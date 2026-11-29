import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { defineConfig } from "vite-plus"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const upstreamMetadata = JSON.parse(
  readFileSync(path.join(projectRoot, "eng/lexxy/upstream.json"), "utf8"),
)
const lexxySourceRoot = process.env.LEXXY_SOURCE_ROOT

function injectPrismGlobal() {
  return {
    name: "inject-prism-global",
    transform(code, id) {
      const normalizedId = id.replaceAll("\\", "/")
      if (!normalizedId.includes("/node_modules/prismjs/components/")) {
        return null
      }

      return {
        code: `import Prism from "prismjs"\n${code}`,
        map: null,
      }
    },
  }
}

function assertSelfContained() {
  return {
    name: "assert-self-contained",
    generateBundle(_outputOptions, bundle) {
      const chunks = Object.values(bundle).filter((output) => output.type === "chunk")
      if (chunks.length !== 1) {
        throw new Error(`Expected one JavaScript chunk, received ${chunks.length}.`)
      }

      const [chunk] = chunks
      const unresolvedImports = [...chunk.imports, ...chunk.dynamicImports].filter(
        (dependency) => dependency !== chunk.fileName,
      )
      if (unresolvedImports.length > 0) {
        throw new Error(`Bundle contains unresolved imports: ${unresolvedImports.join(", ")}`)
      }
    },
  }
}

function stripRolldownRegions() {
  return {
    name: "strip-rolldown-regions",
    generateBundle(_outputOptions, bundle) {
      for (const output of Object.values(bundle)) {
        if (output.type === "chunk") {
          output.code = output.code.replace(/^\s*\/\/#(?:end)?region[^\n]*\n/gm, "")
        }
      }
    },
  }
}

const lexxyBuild = lexxySourceRoot
  ? {
      root: lexxySourceRoot,
      plugins: [injectPrismGlobal(), stripRolldownRegions(), assertSelfContained()],
      resolve: {
        alias: {
          src: path.join(lexxySourceRoot, "src"),
        },
      },
      build: {
        copyPublicDir: false,
        emptyOutDir: true,
        minify: "oxc",
        outDir: path.join(lexxySourceRoot, "dist-blazor"),
        reportCompressedSize: false,
        sourcemap: false,
        target: "esnext",
        lib: {
          entry: path.join(lexxySourceRoot, "src/index.js"),
          formats: ["es"],
          fileName: () => "lexxy.js",
        },
        rollupOptions: {
          output: {
            banner:
              `/*! Lexxy v${upstreamMetadata.version} (${upstreamMetadata.commit}), Lexical v${upstreamMetadata.lexicalVersion}, patched and bundled ` +
              "for Lexxy.Blazor. MIT; see THIRD-PARTY-NOTICES.md. */",
            codeSplitting: false,
            comments: {
              legal: true,
            },
          },
        },
      },
      test: {
        environment: "jsdom",
        exclude: ["**/browser/**", "**/vendor/**", "**/node_modules/**"],
        root: lexxySourceRoot,
      },
    }
  : {}

export default defineConfig({
  ...lexxyBuild,
  lint: {
    ignorePatterns: [
      "**/bin/**",
      "**/obj/**",
      "node_modules/**",
      "src/Lexxy.Blazor/wwwroot/vendor/**",
    ],
  },
  fmt: {
    ignorePatterns: [
      "**/bin/**",
      "**/obj/**",
      "node_modules/**",
      "package-lock.json",
      "src/Lexxy.Blazor/wwwroot/vendor/**",
    ],
    printWidth: 100,
    semi: false,
    singleQuote: false,
  },
})
