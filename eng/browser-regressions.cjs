const playwrightModule = process.env.PLAYWRIGHT_MODULE || "playwright"
const fs = require("node:fs")
const playwright = require(playwrightModule)
const axeCore = require("axe-core")

const targetUrl = process.env.LEXXY_BROWSER_TEST_URL || "http://127.0.0.1:5280/"
const browserEngine = process.env.LEXXY_BROWSER_ENGINE || "chromium"
const executablePath = process.env.BROWSER_EXECUTABLE || undefined

if (
  !Object.hasOwn(playwright, browserEngine) ||
  !["chromium", "firefox", "webkit"].includes(browserEngine)
) {
  throw new Error(`Unsupported LEXXY_BROWSER_ENGINE '${browserEngine}'.`)
}

async function run() {
  const browser = await playwright[browserEngine].launch({ headless: true, executablePath })
  try {
    const context = await browser.newContext()
    const accessibilityPage = await context.newPage()
    await accessibilityPage.route(targetUrl, async (route) => {
      const response = await route.fetch()
      const headers = response.headers()
      delete headers["content-security-policy"]
      await route.fulfill({ response, headers })
    })
    await accessibilityPage.route("**/__lexxy-axe.js", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: axeCore.source,
      }),
    )
    await accessibilityPage.goto(targetUrl, { waitUntil: "domcontentloaded" })
    await accessibilityPage.waitForFunction(() => {
      const editors = document.querySelectorAll("lexxy-editor")
      return editors.length >= 2 && Array.from(editors).every((editor) => editor.editor)
    })
    await accessibilityPage.addScriptTag({ url: new URL("/__lexxy-axe.js", targetUrl).href })
    const accessibility = await accessibilityPage.evaluate(() =>
      globalThis.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"],
        },
      }),
    )
    await accessibilityPage.close()

    const page = await context.newPage()
    const consoleIssues = []
    page.on("console", (message) => {
      if (message.type() === "error" || message.type() === "warning") {
        const text = message.text()
        const isBenignFirefoxPreloadWarning =
          browserEngine === "firefox" &&
          message.type() === "warning" &&
          text.includes("preloaded with link preload was not used within a few seconds") &&
          text.includes("/_framework/dotnet.")
        if (!isBenignFirefoxPreloadWarning) {
          consoleIssues.push(`${message.type()}: ${text}`)
        }
      }
    })
    page.on("pageerror", (error) => consoleIssues.push(`pageerror: ${error.message}`))
    await page.addInitScript(() => {
      globalThis.__lexxyCspViolations = []
      document.addEventListener("securitypolicyviolation", (event) => {
        globalThis.__lexxyCspViolations.push({
          blockedUri: event.blockedURI,
          directive: event.effectiveDirective,
          sourceFile: event.sourceFile,
        })
      })
    })

    await page.route("**/mock-preview.svg", (route) =>
      route.fulfill({
        status: 200,
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
      }),
    )
    const probePaths = [
      "./browser-regression-probe-core.js",
      "./browser-regression-probe-io.js",
      "./browser-regression-probe-boundaries.js",
      "./browser-regression-probe-lexical.js",
      "./browser-regression-probe-formatting.js",
    ]
    for (const [index, probePath] of probePaths.entries()) {
      await page.route(`**/__lexxy-probe-${index}.js`, (route) =>
        route.fulfill({
          status: 200,
          contentType: "application/javascript",
          body: fs.readFileSync(require.resolve(probePath), "utf8"),
        }),
      )
    }

    await page.route("**/__lexxy-control-image.svg", (route) =>
      route.fulfill({
        status: 200,
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90"><rect width="120" height="90" fill="red"/></svg>',
      }),
    )

    await page.goto(targetUrl, { waitUntil: "networkidle" })
    try {
      await page.waitForFunction(() => {
        const editors = document.querySelectorAll("lexxy-editor")
        return editors.length >= 2 && Array.from(editors).every((editor) => editor.editor)
      })
    } catch (error) {
      throw new Error(`${error.message}\n${consoleIssues.join("\n")}`)
    }
    const onBlurHtml = `<p>${"B".repeat(17000)}</p>`
    const explicitHtml = `<p>${"E".repeat(17000)}</p>`
    await page.evaluate((html) => {
      const editor = document.querySelectorAll("lexxy-editor")[0]
      editor.dispatchEvent(new CustomEvent("lexxy:focus", { bubbles: true }))
      editor.value = html
      editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
      editor.dispatchEvent(new CustomEvent("lexxy:blur", { bubbles: true }))
    }, onBlurHtml)
    await page.waitForFunction(
      (html) => document.querySelectorAll(".sample-output code")[0]?.textContent === html,
      onBlurHtml,
    )
    await page.evaluate((html) => {
      const editor = document.querySelectorAll("lexxy-editor")[1]
      editor.value = html
      editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
    }, explicitHtml)
    await page.getByRole("button", { name: "Flush HTML" }).click()
    await page.waitForFunction(
      (html) => document.querySelectorAll(".sample-output code")[1]?.textContent === html,
      explicitHtml,
    )
    const largeReadableText = "文🌍".repeat(20000)
    await page.evaluate((text) => {
      const editor = document.querySelectorAll("lexxy-editor")[1]
      editor.value = `<p>${text}</p>`
      editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
    }, largeReadableText)
    await page.getByRole("button", { name: "Read text", exact: true }).click()
    await page.waitForFunction(
      (text) => document.querySelector(".sample-readable-text code")?.textContent === text,
      largeReadableText,
    )
    await page.evaluate(() => {
      const editor = document.querySelectorAll("lexxy-editor")[1]
      editor.value = "<p><br></p>"
      editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
    })
    await page.getByRole("button", { name: "Read text", exact: true }).click()
    await page.waitForFunction(
      () => document.querySelector(".sample-readable-text code")?.textContent === "",
    )
    await page.locator(".sample-form-submit").click()
    await page.waitForFunction(() =>
      document.querySelector(".sample-form-status")?.textContent.includes("required"),
    )
    await page.evaluate(() => {
      const editor = document.querySelectorAll("lexxy-editor")[2]
      editor.value = "<p>Form content</p>"
      editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
      editor.dispatchEvent(new CustomEvent("lexxy:blur", { bubbles: true }))
    })
    await page.locator(".sample-form-submit").click()
    await page.waitForFunction(() =>
      document.querySelector(".sample-form-status")?.textContent.includes("valid"),
    )

    const firstEditor = page.locator("lexxy-editor").nth(0)
    await firstEditor.locator(".lexxy-editor__content").focus()
    const focusOutlineStyle = await firstEditor.evaluate(
      (editor) => getComputedStyle(editor).outlineStyle,
    )
    await page.getByLabel("Disabled").check()
    await page.waitForFunction(() =>
      document.querySelectorAll("lexxy-editor")[0]?.classList.contains("lexxy-editor--disabled"),
    )
    await page.getByLabel("Read only").check()
    await page.waitForFunction(() =>
      document.querySelectorAll("lexxy-editor")[1]?.classList.contains("lexxy-editor--readonly"),
    )
    const editorStateStyles = await page.evaluate((focusOutlineStyle) => {
      const [disabledEditor, readOnlyEditor] = document.querySelectorAll("lexxy-editor")
      return {
        focusOutlineStyle,
        disabledCursor: getComputedStyle(disabledEditor).cursor,
        disabledOpacity: Number.parseFloat(getComputedStyle(disabledEditor).opacity),
        readOnlyBackground: getComputedStyle(readOnlyEditor).backgroundColor,
      }
    }, focusOutlineStyle)

    for (const index of probePaths.keys()) {
      await page.addScriptTag({ url: new URL(`/__lexxy-probe-${index}.js`, targetUrl).href })
    }
    const coreResult = await page.evaluate(() => window.runLexxyCoreRegressionProbe())
    const ioResult = await page.evaluate(() => window.runLexxyIoRegressionProbe())
    const boundaryResult = await page.evaluate(() => window.runLexxyBoundaryRegressionProbe())
    const lexicalResult = await page.evaluate(() => window.runLexxyLexicalRegressionProbe())
    const formattingResult = await page.evaluate(() => window.runLexxyFormattingRegressionProbe())
    const decoratorResult = await page.evaluate(() =>
      window.runLexxyDecoratorControlsRegressionProbe(),
    )
    const result = {
      ...coreResult,
      ...ioResult,
      ...boundaryResult,
      ...lexicalResult,
      ...formattingResult,
      ...decoratorResult,
    }

    const failures = []
    if (
      !result.decoratorControls.readOnlyCannotOpen ||
      !result.decoratorControls.readOnlyCannotSave ||
      !result.decoratorControls.readOnlyClosesOpenDialog ||
      !result.decoratorControls.readOnlyDiscardsOpenDraft ||
      !result.decoratorControls.draftWasDiscarded ||
      !result.decoratorControls.editableCanSave ||
      !result.decoratorControls.defaultDividerHasRemove ||
      !result.decoratorControls.readOnlyCannotRemoveDivider ||
      !result.decoratorControls.defaultDividerCanRemove
    ) {
      failures.push(`decoratorControls=${JSON.stringify(result.decoratorControls)}`)
    }
    if (accessibility.violations.length > 0) {
      failures.push(
        `accessibility=${JSON.stringify(
          accessibility.violations.map(({ id, impact, nodes }) => ({
            id,
            impact,
            targets: nodes.map((node) => node.target),
          })),
        )}`,
      )
    }
    if (
      editorStateStyles.focusOutlineStyle !== "solid" ||
      editorStateStyles.disabledCursor !== "not-allowed" ||
      editorStateStyles.disabledOpacity >= 1 ||
      editorStateStyles.readOnlyBackground === "rgba(0, 0, 0, 0)"
    ) {
      failures.push(`editorStateStyles=${JSON.stringify(editorStateStyles)}`)
    }
    if (
      result.formSubmission.beforeCommit !== 0 ||
      result.formSubmission.afterCommit !== 1 ||
      !result.formSubmission.originalSubmitterPreserved ||
      !result.formSubmission.detachedSubmitterAborted ||
      result.formSubmission.dirty
    ) {
      failures.push(`formSubmission=${JSON.stringify(result.formSubmission)}`)
    }
    if (
      result.remount.blurCount !== 1 ||
      result.remount.commitCount !== 1 ||
      result.remount.committedHtml !== "<p>dirty-remount</p>" ||
      result.remount.dirty ||
      result.remount.focused
    ) {
      failures.push(`remount=${JSON.stringify(result.remount)}`)
    }
    if (
      result.cleanRemount.blurCount !== 1 ||
      result.cleanRemount.commitCount !== 1 ||
      result.cleanRemount.committedHtml !== "<p>canonicalized-remount</p>" ||
      result.cleanRemount.dirty
    ) {
      failures.push(`cleanRemount=${JSON.stringify(result.cleanRemount)}`)
    }
    if (
      result.callbackRemount.blurCount !== 1 ||
      result.callbackRemount.commitCount !== 1 ||
      result.callbackRemount.committedHtml !== "<p>callback-remount-canonical</p>" ||
      result.callbackRemount.dirty
    ) {
      failures.push(`callbackRemount=${JSON.stringify(result.callbackRemount)}`)
    }
    if (
      result.syntheticCallbackRemount.blurCount !== 1 ||
      result.syntheticCallbackRemount.commitCount !== 1 ||
      result.syntheticCallbackRemount.committedHtml !== "<p>synthetic-callback-canonical</p>" ||
      result.syntheticCallbackRemount.dirty
    ) {
      failures.push(`syntheticCallbackRemount=${JSON.stringify(result.syntheticCallbackRemount)}`)
    }
    if (result.stream.attempts < 2 || result.stream.liveReferences !== 0) {
      failures.push(`stream=${JSON.stringify(result.stream)}`)
    }
    if (
      result.debounce.commits !== 1 ||
      result.debounce.elapsedMilliseconds >= 620 ||
      result.debounce.dirty
    ) {
      failures.push(`debounce=${JSON.stringify(result.debounce)}`)
    }
    if (
      result.debounceRemount.commits !== 1 ||
      result.debounceRemount.elapsedMilliseconds >= 620 ||
      result.debounceRemount.committedHtml !== "<p>debounce-remount-canonical</p>" ||
      result.debounceRemount.dirty
    ) {
      failures.push(`debounceRemount=${JSON.stringify(result.debounceRemount)}`)
    }
    if (result.refocus.blurCount !== 1 || result.refocus.commitCount !== 1) {
      failures.push(`refocus=${JSON.stringify(result.refocus)}`)
    }
    if (
      result.slowRemount.blurCount !== 2 ||
      result.slowRemount.commitCount !== 0 ||
      !result.slowRemount.dirty
    ) {
      failures.push(`slowRemount=${JSON.stringify(result.slowRemount)}`)
    }
    if (
      JSON.stringify(result.preAttachment.orderedCalls) !==
        JSON.stringify(["NotifyFocusAsync", "NotifyBlurAsync", "NotifyCommittedAsync"]) ||
      result.preAttachment.dirty
    ) {
      failures.push(`preAttachment=${JSON.stringify(result.preAttachment)}`)
    }
    if (
      JSON.stringify(result.preAttachmentMode.orderedCalls) !==
        JSON.stringify(["NotifyFocusAsync", "NotifyBlurAsync"]) ||
      result.preAttachmentMode.commitCount !== 0 ||
      !result.preAttachmentMode.dirty ||
      result.preAttachmentMode.retryPending
    ) {
      failures.push(`preAttachmentMode=${JSON.stringify(result.preAttachmentMode)}`)
    }
    if (
      result.size.notifications !== 1 ||
      result.size.commits !== 1 ||
      result.size.dirty ||
      result.size.blocked ||
      result.size.queued !== 0
    ) {
      failures.push(`size=${JSON.stringify(result.size)}`)
    }
    if (result.commands.readableText !== "Readable command text") {
      failures.push(`commands=${JSON.stringify(result.commands)}`)
    }
    if (
      !result.prompts.inserted ||
      result.prompts.listboxRole !== "listbox" ||
      result.prompts.optionRole !== "option" ||
      !result.prompts.activeDescendant ||
      JSON.stringify(result.prompts.structuredReferences) !==
        JSON.stringify(["person-1", "person-2", "person-1"]) ||
      result.prompts.structuredContentTypes?.some(
        (contentType) => contentType !== "application/vnd.lexxy.person",
      ) ||
      result.prompts.providerStructured?.calls !== 1 ||
      !result.prompts.providerStructured?.inserted
    ) {
      failures.push(`prompts=${JSON.stringify(result.prompts)}`)
    }
    if (
      result.embeds.referenceCount !== 1 ||
      result.embeds.contentType !== "application/vnd.lexxy.embed" ||
      result.embeds.readOnlyInsertion !== false ||
      result.embeds.disabledInsertion !== false ||
      result.embeds.blockedReferenceCount !== 0
    ) {
      failures.push(`embeds=${JSON.stringify(result.embeds)}`)
    }
    if (
      JSON.stringify(result.toolbar.names) !== JSON.stringify(["undo", "redo", "bold"]) ||
      result.toolbar.boldLabel !== "Strong emphasis" ||
      result.toolbar.undoLabel !== "Step back" ||
      result.toolbar.extensionOption !== "isolated" ||
      result.toolbar.cleanupCount !== 1
    ) {
      failures.push(`toolbar=${JSON.stringify(result.toolbar)}`)
    }
    if (
      !result.attachments.attachmentHtml.includes("attachment_1") ||
      !result.attachments.attachmentHtml.includes("notes.txt") ||
      !result.attachments.uploadCompletionNotified ||
      JSON.stringify(result.attachments.attachmentRequests) !==
        JSON.stringify([
          { url: "/mock-attachments/token", method: "GET" },
          { url: "/mock-attachments", method: "POST" },
        ])
    ) {
      failures.push(`attachments=${JSON.stringify(result.attachments)}`)
    }
    const previewStatusRequests = result.deferredPreview.requests.filter((request) =>
      request.url.endsWith("/preview/status"),
    )
    if (
      previewStatusRequests.length !== 5 ||
      previewStatusRequests.some(
        (request) => request.method !== "GET" || request.credentials !== "same-origin",
      ) ||
      !result.deferredPreview.rendered ||
      !result.deferredPreview.hydratedRendered ||
      !result.deferredPreview.remountedRendered ||
      !result.deferredPreview.rejectedCrossOriginStatus ||
      !result.deferredPreview.malformedUrlsTerminated ||
      !result.deferredPreview.concurrentEditPreserved ||
      !result.deferredPreview.stayedClean ||
      !result.deferredPreview.abortObserved ||
      !result.deferredPreview.valueAfter.includes("mock-preview.svg") ||
      !result.deferredPreview.valueAfter.includes('width="800"') ||
      result.deferredPreview.valueAfter.includes("preview-status-url")
    ) {
      failures.push(`deferredPreview=${JSON.stringify(result.deferredPreview)}`)
    }
    if (
      JSON.stringify(result.uploadRemount.requests) !==
        JSON.stringify([
          { url: "/mock-attachments/token", method: "GET" },
          { url: "/mock-attachments", method: "POST" },
          { url: "/mock-attachments/attachment_2", method: "DELETE" },
        ]) ||
      result.uploadRemount.value.includes("attachment_2") ||
      result.uploadRemount.errorCalls !== 0
    ) {
      failures.push(`uploadRemount=${JSON.stringify(result.uploadRemount)}`)
    }
    if (
      !result.uploadAbort.aborted ||
      result.uploadAbort.requests.some((request) => request.method === "DELETE") ||
      result.uploadAbort.errorCalls !== 0
    ) {
      failures.push(`uploadAbort=${JSON.stringify(result.uploadAbort)}`)
    }
    if (
      result.isolation.secondValueBeforeDispose !== "<p>initial</p>" ||
      result.isolation.secondValueAfterDispose !== "<p>second-survives</p>" ||
      result.isolation.firstCallbacks < 1 ||
      result.isolation.secondCallbacks < 1 ||
      result.isolation.firstChangedCallbacksAfterEdit <=
        result.isolation.firstChangedCallbacksBeforeEdit ||
      result.isolation.secondChangedCallbacksAfterEdit <=
        result.isolation.secondChangedCallbacksBeforeEdit ||
      !result.isolation.runtimePreservedEditor ||
      !result.isolation.configurationReplacedEditor ||
      !result.isolation.disposedDomEmpty ||
      !result.isolation.survivingEditorFocused
    ) {
      failures.push(`isolation=${JSON.stringify(result.isolation)}`)
    }
    const attachmentPosts = result.attachmentContract.requests.filter(
      (request) => request.method === "POST",
    )
    const attachmentTokenRequests = result.attachmentContract.requests.filter(
      (request) => request.method === "GET",
    )
    if (
      result.attachmentContract.tokenFetches !== 2 ||
      JSON.stringify(attachmentTokenRequests.map((request) => request.url)) !==
        JSON.stringify([
          "/boundary-attachments/token",
          "/replacement-boundary-attachments/token",
        ]) ||
      attachmentTokenRequests.some((request) => request.credentials !== "same-origin") ||
      attachmentPosts.length !== 3 ||
      attachmentPosts.some(
        (request) =>
          request.credentials !== "same-origin" ||
          !request.isFormData ||
          request.fileType !== "text/plain",
      ) ||
      JSON.stringify(attachmentPosts.map((request) => request.token)) !==
        JSON.stringify(["boundary-token", "boundary-token", "replacement-token"]) ||
      JSON.stringify(attachmentPosts.map((request) => request.fileName)) !==
        JSON.stringify(["first.txt", "second.txt", "replacement.txt"]) ||
      JSON.stringify(attachmentPosts.map((request) => request.fileText)) !==
        JSON.stringify(["first-body", "second-body", "replacement-body"]) ||
      !result.attachmentContract.insertedBoth ||
      result.attachmentContract.errorCalls !== 0
    ) {
      failures.push(`attachmentContract=${JSON.stringify(result.attachmentContract)}`)
    }
    const staleTokenRequests = result.staleTokenPromise.requests.filter(
      (request) => request.method === "GET",
    )
    const staleTokenUploads = result.staleTokenPromise.requests.filter(
      (request) => request.method === "POST",
    )
    if (
      JSON.stringify(staleTokenRequests.map((request) => request.url)) !==
        JSON.stringify([
          "/stale-token-attachments/token",
          "/replacement-stale-token-attachments/token",
        ]) ||
      staleTokenUploads.length !== 2 ||
      staleTokenUploads.some((request) => request.token !== "replacement-stale-token") ||
      !result.staleTokenPromise.insertedBoth ||
      result.staleTokenPromise.errorCalls !== 0
    ) {
      failures.push(`staleTokenPromise=${JSON.stringify(result.staleTokenPromise)}`)
    }
    if (
      result.rejectedMime.requests !== 0 ||
      result.rejectedMime.controllers !== 0 ||
      !result.rejectedMime.unchangedValue
    ) {
      failures.push(`rejectedMime=${JSON.stringify(result.rejectedMime)}`)
    }
    if (
      result.perEditorTokens.tokenFetches !== 2 ||
      result.perEditorTokens.uploads !== 2 ||
      !result.perEditorTokens.valuesIsolated
    ) {
      failures.push(`perEditorTokens=${JSON.stringify(result.perEditorTokens)}`)
    }
    if (
      result.tokenFailure.requests.length !== 1 ||
      result.tokenFailure.errorMessages.length !== 1 ||
      result.tokenFailure.errorMessages[0] !== "Token rejected." ||
      result.tokenFailure.containsAttachment ||
      result.tokenFailure.containsFailureName ||
      result.tokenFailure.controllers !== 0
    ) {
      failures.push(`tokenFailure=${JSON.stringify(result.tokenFailure)}`)
    }
    if (
      result.uploadFailure.requests.length !== 2 ||
      result.uploadFailure.errorMessages.length !== 1 ||
      result.uploadFailure.errorMessages[0] !== "Content inspection failed." ||
      result.uploadFailure.containsAttachment ||
      result.uploadFailure.containsFailureName ||
      result.uploadFailure.controllers !== 0
    ) {
      failures.push(`uploadFailure=${JSON.stringify(result.uploadFailure)}`)
    }
    if (
      result.invalidReference.requests.length !== 2 ||
      result.invalidReference.errorMessages.length !== 1 ||
      result.invalidReference.errorMessages[0] !==
        "The attachment endpoint returned an invalid reference." ||
      result.invalidReference.containsAttachment ||
      result.invalidReference.containsFailureName ||
      result.invalidReference.controllers !== 0
    ) {
      failures.push(`invalidReference=${JSON.stringify(result.invalidReference)}`)
    }
    if (!result.disposeUpload.aborted || result.disposeUpload.errorCalls !== 0) {
      failures.push(`disposeUpload=${JSON.stringify(result.disposeUpload)}`)
    }
    if (
      result.snapshots.retainedBeforeExpiry !== 16 ||
      result.snapshots.retainedAfterExpiry !== 1 ||
      result.snapshots.retainedAfterAcknowledgement !== 0 ||
      !result.snapshots.boundError?.includes("at most 16") ||
      !result.snapshots.acknowledgementAfterExpiry ||
      result.snapshots.committedValueAfterExpiry !== result.snapshots.retainedBaseline
    ) {
      failures.push(`snapshots=${JSON.stringify(result.snapshots)}`)
    }
    if (consoleIssues.length > 0) {
      failures.push(`console=${JSON.stringify(consoleIssues)}`)
    }
    const cspViolations = await page.evaluate(() => globalThis.__lexxyCspViolations)
    if (cspViolations.length > 0) {
      failures.push(`csp=${JSON.stringify(cspViolations)}`)
    }
    if (failures.length > 0) {
      throw new Error(failures.join("\n"))
    }

    process.stdout.write(
      `${JSON.stringify(
        {
          targetUrl,
          browserEngine,
          accessibility: { violations: accessibility.violations.length },
          csp: { violations: cspViolations.length },
          integration: {
            onBlurBytes: Buffer.byteLength(onBlurHtml, "utf8"),
            explicitBytes: Buffer.byteLength(explicitHtml, "utf8"),
            formValidated: true,
          },
          result,
        },
        null,
        2,
      )}\n`,
    )
  } finally {
    await browser.close()
  }
}

run().catch((error) => {
  console.error(error.stack || error)
  process.exitCode = 1
})
