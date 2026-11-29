import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const scriptRoot = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(scriptRoot, "../..")
const metadataPath = path.join(scriptRoot, "upstream.json")
const lockPath = path.join(scriptRoot, "assets.lock.json")
const assetDirectory = path.join(projectRoot, "src/Lexxy.Blazor/wwwroot/vendor/lexxy")
const viteConfigPath = path.join(projectRoot, "vite.config.mjs")
const metadata = JSON.parse(readFileSync(metadataPath, "utf8"))

const parsedArguments = parseArguments(process.argv.slice(2))
const upstreamPath = path.resolve(
  parsedArguments.upstreamPath ?? path.join(projectRoot, ".upstream/lexxy"),
)

if (!existsSync(upstreamPath)) {
  throw new Error(`Lexxy checkout not found at ${upstreamPath}. See eng/lexxy/README.md.`)
}

run("git", ["-C", upstreamPath, "cat-file", "-e", `${metadata.commit}^{commit}`], projectRoot)
const packageJson = JSON.parse(
  run("git", ["-C", upstreamPath, "show", `${metadata.commit}:package.json`], projectRoot, {
    capture: true,
  }),
)
if (packageJson.name !== metadata.package || packageJson.version !== metadata.version) {
  throw new Error("Lexxy source identity does not match upstream.json.")
}

const temporaryRoot = mkdtempSync(path.join(tmpdir(), "lexxy-blazor-build-"))
const sourceRoot = path.join(temporaryRoot, "source")
const archivePath = path.join(temporaryRoot, "source.tar")

try {
  mkdirSync(sourceRoot)
  run(
    "git",
    ["-C", upstreamPath, "archive", "--format=tar", `--output=${archivePath}`, metadata.commit],
    projectRoot,
  )
  run("tar", ["-xf", archivePath, "-C", sourceRoot], projectRoot)

  for (const relativePatchPath of metadata.patches) {
    run(
      "git",
      ["apply", "--whitespace=nowarn", path.join(scriptRoot, relativePatchPath)],
      sourceRoot,
    )
  }

  run(
    "vp",
    [
      "exec",
      "yarn",
      "--cwd",
      sourceRoot,
      "install",
      "--frozen-lockfile",
      "--non-interactive",
      "--ignore-scripts",
    ],
    projectRoot,
  )
  const buildEnvironment = { ...process.env, LEXXY_SOURCE_ROOT: sourceRoot }
  const lexicalPackages = [
    "lexical",
    ...readdirSync(path.join(sourceRoot, "node_modules/@lexical")).map(
      (name) => `@lexical/${name}`,
    ),
  ]
  for (const name of lexicalPackages) {
    const installed = JSON.parse(
      readFileSync(path.join(sourceRoot, "node_modules", name, "package.json"), "utf8"),
    )
    if (installed.version !== metadata.lexicalVersion) {
      throw new Error(`Expected ${name} ${metadata.lexicalVersion}, received ${installed.version}.`)
    }
  }
  run(
    process.execPath,
    [
      path.join(projectRoot, "node_modules/vitest/vitest.mjs"),
      "run",
      "test/javascript/",
      "--config",
      viteConfigPath,
    ],
    sourceRoot,
    { env: buildEnvironment },
  )
  run("vp", ["build", "--config", viteConfigPath], projectRoot, {
    env: buildEnvironment,
  })

  const builtJavaScript = path.join(sourceRoot, "dist-blazor/lexxy.js")
  const builtCss = path.join(sourceRoot, "dist-blazor/lexxy.css")
  normalizeGeneratedJavaScript(builtJavaScript)
  writeFileSync(builtCss, normalizedCss(sourceRoot), "utf8")
  const domPurifyVersion = JSON.parse(
    readFileSync(path.join(sourceRoot, "node_modules/dompurify/package.json"), "utf8"),
  ).version
  assertBrowserReadyAssets(builtJavaScript, builtCss, domPurifyVersion)

  const assets = Object.fromEntries(
    [
      ["lexxy.js", builtJavaScript],
      ["lexxy.css", builtCss],
    ].map(([name, assetPath]) => [
      name,
      {
        sha256: sha256(assetPath),
        bytes: statSync(assetPath).size,
      },
    ]),
  )

  if (parsedArguments.verify) {
    verifyAssets(assets)
    console.log(`Verified Lexxy ${metadata.version} assets at commit ${metadata.commit}.`)
  } else {
    mkdirSync(assetDirectory, { recursive: true })
    for (const name of Object.keys(assets)) {
      copyFileSync(path.join(sourceRoot, "dist-blazor", name), path.join(assetDirectory, name))
    }

    writeFileSync(
      lockPath,
      `${JSON.stringify(
        {
          package: metadata.package,
          version: metadata.version,
          commit: metadata.commit,
          lexicalVersion: metadata.lexicalVersion,
          assets,
        },
        null,
        2,
      )}\n`,
      "utf8",
    )
    console.log(`Wrote Lexxy ${metadata.version} assets to ${assetDirectory}.`)
  }
} finally {
  rmSync(temporaryRoot, { recursive: true, force: true })
}

function parseArguments(argumentsToParse) {
  const parsed = { verify: false, upstreamPath: null }
  for (let index = 0; index < argumentsToParse.length; index += 1) {
    const argument = argumentsToParse[index]
    if (argument === "--verify") {
      parsed.verify = true
    } else if (argument === "--upstream-path") {
      parsed.upstreamPath = argumentsToParse[++index]
      if (!parsed.upstreamPath) {
        throw new Error("--upstream-path requires a value.")
      }
    } else {
      throw new Error(`Unknown argument: ${argument}`)
    }
  }

  return parsed
}

function run(command, argumentsToRun, workingDirectory, options = {}) {
  const result = execFileSync(command, argumentsToRun, {
    cwd: workingDirectory,
    encoding: "utf8",
    env: options.env ?? process.env,
    stdio: options.capture ? ["ignore", "pipe", "inherit"] : "inherit",
  })
  return options.capture ? result : ""
}

function normalizedCss(sourceRoot) {
  const stylesheetRoot = path.join(sourceRoot, "app/assets/stylesheets")
  const parts = ["lexxy-variables.css", "lexxy-content.css", "lexxy-editor.css"].map((name) => {
    const source = readFileSync(path.join(stylesheetRoot, name), "utf8")
      .replaceAll("\r\n", "\n")
      .replace(/^\s*@import\s+url\(["']lexxy-variables\.css["']\);\s*\n?/gm, "")
    return `/* Upstream: ${name} */\n${source.trim()}`
  })
  const banner =
    `/*! Lexxy v${metadata.version} (${metadata.commit}), Lexical v${metadata.lexicalVersion}, patched and bundled ` +
    "for Lexxy.Blazor. MIT; see THIRD-PARTY-NOTICES.md. */"
  return `${banner}\n\n${parts.join("\n\n")}\n`
}

function normalizeGeneratedJavaScript(javaScriptPath) {
  const javaScript = readFileSync(javaScriptPath, "utf8")
    .replaceAll("\r\n", "\n")
    .replace(/^\/\/ [^\n]*\blexxy-blazor-build-[A-Za-z0-9]+\/source\/[^\n]*\n/gm, "")
    .replace(/[ \t]+$/gm, "")
  writeFileSync(javaScriptPath, javaScript, "utf8")
}

function assertBrowserReadyAssets(javaScriptPath, cssPath, domPurifyVersion) {
  const javaScript = readFileSync(javaScriptPath, "utf8")
  const css = readFileSync(cssPath, "utf8")
  const expectedBanner =
    `/*! Lexxy v${metadata.version} (${metadata.commit}), Lexical v${metadata.lexicalVersion}, patched and bundled ` +
    "for Lexxy.Blazor. MIT; see THIRD-PARTY-NOTICES.md. */"
  if (javaScript.length < 10_000 || !javaScript.includes("customElements")) {
    throw new Error("The generated JavaScript does not look like a complete Lexxy browser bundle.")
  }
  if (!javaScript.startsWith(expectedBanner)) {
    throw new Error("The generated JavaScript is missing the Lexxy provenance banner.")
  }
  if (!javaScript.includes(`/*! @license DOMPurify ${domPurifyVersion} |`)) {
    const legalComments = javaScript.match(/\/\*![\s\S]*?\*\//g) ?? []
    throw new Error(
      `The generated JavaScript is missing the DOMPurify license banner. ` +
        `Preserved legal comments: ${legalComments.join(" | ")}`,
    )
  }
  if (/^\s*import\b\s*(?:["'{*]|[A-Za-z_$])/m.test(javaScript)) {
    const imports = javaScript.match(/^\s*import\b[^\n]*/gm) ?? []
    throw new Error(
      `The generated JavaScript still contains top-level imports: ${imports.join(" | ")}`,
    )
  }
  if (/^\s*@import\b/m.test(css)) {
    throw new Error("The generated CSS still contains an @import rule.")
  }
  if (/url\(\s*(?!(?:data:|["']data:))/.test(css)) {
    throw new Error("The generated CSS contains a non-data URL dependency.")
  }
}

function verifyAssets(assets) {
  if (!existsSync(lockPath)) {
    throw new Error("Cannot verify assets because assets.lock.json does not exist.")
  }

  const expectedLock = JSON.parse(readFileSync(lockPath, "utf8"))
  for (const field of ["package", "version", "commit", "lexicalVersion"]) {
    if (expectedLock[field] !== metadata[field]) {
      throw new Error(`Asset lock ${field} does not match upstream.json.`)
    }
  }
  for (const [name, asset] of Object.entries(assets)) {
    const committedPath = path.join(assetDirectory, name)
    if (!existsSync(committedPath)) {
      throw new Error(`Committed asset is missing: ${committedPath}`)
    }

    const committedHash = sha256(committedPath)
    if (
      committedHash !== asset.sha256 ||
      committedHash !== expectedLock.assets[name]?.sha256 ||
      statSync(committedPath).size !== asset.bytes ||
      asset.bytes !== expectedLock.assets[name]?.bytes
    ) {
      throw new Error(`Asset verification failed for ${name}.`)
    }
  }
}

function sha256(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex")
}
