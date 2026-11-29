window.runLexxyIoRegressionProbe = async () => {
  const { bridge, blur, createOptions, createState, delay, edit, focus, waitUntil } =
    window.lexxyRegressionProbe
  const originalCreateStream = DotNet.createJSStreamReference
  const originalDisposeReference = DotNet.disposeJSObjectReference
  const liveStreamReferences = new Set()
  let streamAttempts = 0
  DotNet.createJSStreamReference = (value) => {
    const reference = originalCreateStream(value)
    liveStreamReferences.add(reference.__jsObjectId)
    return reference
  }
  DotNet.disposeJSObjectReference = (reference) => {
    liveStreamReferences.delete(reference?.__jsObjectId)
    return originalDisposeReference(reference)
  }

  let streamState
  try {
    const streamOptions = createOptions("stream", { streamThresholdBytes: 1 })
    streamState = await createState("stream", streamOptions, async (method) => {
      if (method === "NotifyCommittedFromStreamAsync") {
        streamAttempts += 1
        if (streamAttempts === 1) {
          bridge.updateRuntime(streamState, {
            ...streamState.runtime,
            updateMode: "explicit",
          })
        }
        throw new Error("Controlled streamed callback rejection.")
      }

      return undefined
    })
    edit(streamState, "<p>streamed-retry</p>")
    focus(streamState)
    blur(streamState)
    await waitUntil(() => streamAttempts >= 2)
    await delay(20)
  } finally {
    if (streamState) {
      bridge.dispose(streamState)
    }

    DotNet.createJSStreamReference = originalCreateStream
    DotNet.disposeJSObjectReference = originalDisposeReference
  }
  const streamResult = {
    attempts: streamAttempts,
    liveReferences: liveStreamReferences.size,
  }

  let debounceCommitCount = 0
  let debounceCommitTime = null
  const debounceOptions = createOptions("debounce", {
    updateMode: "debounced",
    debounceDelayMilliseconds: 1000,
    debounceMaximumWaitMilliseconds: 400,
  })
  const debounceState = await createState("debounce", debounceOptions, async (method) => {
    if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
      debounceCommitCount += 1
      debounceCommitTime = performance.now()
      return true
    }

    return undefined
  })
  const debounceStart = performance.now()
  edit(debounceState, "<p>debounce-deadline</p>")
  await delay(300)
  bridge.updateRuntime(debounceState, {
    ...debounceState.runtime,
    maximumDocumentBytes: debounceState.runtime.maximumDocumentBytes + 1,
  })
  await waitUntil(() => debounceCommitCount === 1)
  const debounceResult = {
    commits: debounceCommitCount,
    elapsedMilliseconds: debounceCommitTime - debounceStart,
    dirty: debounceState.dirty,
  }
  bridge.dispose(debounceState)

  let debounceRemountCommitCount = 0
  let debounceRemountCommitTime = null
  let debounceRemountHtml = null
  const debounceRemountOptions = createOptions("debounce-remount", {
    updateMode: "debounced",
    debounceDelayMilliseconds: 1000,
    debounceMaximumWaitMilliseconds: 400,
  })
  const debounceRemountState = await createState(
    "debounce-remount",
    debounceRemountOptions,
    async (method, ...args) => {
      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        debounceRemountCommitCount += 1
        debounceRemountCommitTime = performance.now()
        debounceRemountHtml = method === "NotifyCommittedAsync" ? args[0] : "<stream>"
        return true
      }

      return undefined
    },
  )
  const debounceRemountStart = performance.now()
  edit(debounceRemountState, "<p>debounce-before-remount</p>")
  await delay(300)
  debounceRemountState.host.addEventListener(
    "lexxy:initialize",
    (event) => {
      event.target.value = "<p>debounce-remount-canonical</p>"
      event.target.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
    },
    { capture: true, once: true },
  )
  await bridge.reconfigure(
    debounceRemountState,
    {
      ...debounceRemountOptions,
      configuration: {
        ...debounceRemountOptions.configuration,
        placeholder: "after",
      },
    },
    null,
    null,
  )
  await waitUntil(() => debounceRemountCommitCount === 1)
  const debounceRemountResult = {
    commits: debounceRemountCommitCount,
    elapsedMilliseconds: debounceRemountCommitTime - debounceRemountStart,
    committedHtml: debounceRemountHtml,
    dirty: debounceRemountState.dirty,
  }
  bridge.dispose(debounceRemountState)

  let sizeNotifications = 0
  let sizeCommits = 0
  let sizeState
  const sizeOptions = createOptions("size", {
    streamThresholdBytes: 16,
    maximumDocumentBytes: 32,
  })
  sizeState = await createState("size", sizeOptions, async (method) => {
    if (method === "NotifyDocumentTooLargeAsync") {
      sizeNotifications += 1
      await bridge.reconfigure(
        sizeState,
        {
          ...sizeOptions,
          configuration: {
            ...sizeOptions.configuration,
            placeholder: "raised-limit",
          },
          runtime: {
            ...sizeState.runtime,
            maximumDocumentBytes: 2048,
          },
        },
        null,
        null,
      )
      return undefined
    }

    if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
      sizeCommits += 1
      return true
    }

    return undefined
  })
  edit(sizeState, `<p>${"L".repeat(128)}</p>`)
  focus(sizeState)
  blur(sizeState)
  await waitUntil(() => sizeCommits === 1 && !sizeState.dirty)
  const sizeResult = {
    notifications: sizeNotifications,
    commits: sizeCommits,
    dirty: sizeState.dirty,
    blocked: sizeState.sizeBlockedCommitRequest !== null,
    queued: sizeState.commitRequests.length,
  }
  bridge.dispose(sizeState)

  const snapshotOptions = createOptions("snapshots")
  const snapshotState = await createState("snapshots", snapshotOptions, async () => undefined)
  const retainedBaseline = "<p>retained-baseline</p>"
  edit(snapshotState, retainedBaseline)
  const originalSetTimeout = window.setTimeout
  const leaseCallbacks = []
  window.setTimeout = (callback, milliseconds, ...args) => {
    if (milliseconds === 5 * 60 * 1000) {
      leaseCallbacks.push(() => callback(...args))
      return 900000 + leaseCallbacks.length
    }

    return originalSetTimeout(callback, milliseconds, ...args)
  }
  let boundError = null
  let firstSnapshotMetadata = null
  try {
    for (let index = 0; index < 16; index += 1) {
      const metadata = bridge.prepareValue(snapshotState, `lease-${index}`)
      firstSnapshotMetadata ??= metadata
      if (index === 0) {
        bridge.retainPreparedValue(snapshotState, metadata.token)
      }
    }

    try {
      bridge.prepareValue(snapshotState, "lease-overflow")
    } catch (error) {
      boundError = error.message
    }
  } finally {
    window.setTimeout = originalSetTimeout
  }
  const retainedBeforeExpiry = snapshotState.preparedValues.size
  edit(snapshotState, "<p>newer-dirty-value</p>")
  for (const expire of leaseCallbacks) {
    expire()
  }
  const retainedAfterExpiry = snapshotState.preparedValues.size
  let acknowledgementAfterExpiry = true
  try {
    bridge.acknowledgePreparedValue(snapshotState, firstSnapshotMetadata.token)
  } catch {
    acknowledgementAfterExpiry = false
  }
  const committedValueAfterExpiry = snapshotState.committedValue
  const retainedAfterAcknowledgement = snapshotState.preparedValues.size
  bridge.dispose(snapshotState)

  const commandState = await createState("commands", createOptions("commands"), async (method) =>
    method.startsWith("NotifyCommitted") ? true : undefined,
  )
  edit(commandState, "<p>Readable command text</p>")
  await delay(50)
  const readableText = bridge.readText(commandState)
  await bridge.undo(commandState)
  await bridge.redo(commandState)
  bridge.dispose(commandState)

  const promptOptions = createOptions("inline-prompt")
  promptOptions.configuration = {
    ...promptOptions.configuration,
    prompts: [
      {
        key: "people",
        trigger: "@",
        sourceMode: "inline",
        insertionMode: "text",
        structuredKinds: [],
        supportsSpacesInSearch: false,
        onlyAt: null,
        emptyText: "No people",
        minimumQueryLength: 0,
        maximumResults: 10,
        items: [
          {
            key: "alice",
            label: "Alice",
            searchText: "Alice",
            insertionText: "Alice",
            structuredInsertions: [],
          },
          {
            key: "bob",
            label: "Bob",
            searchText: "Bob",
            insertionText: "Bob",
            structuredInsertions: [],
          },
        ],
      },
      {
        key: "groups",
        trigger: "#",
        sourceMode: "inline",
        insertionMode: "structured",
        structuredKinds: ["person"],
        supportsSpacesInSearch: false,
        onlyAt: null,
        emptyText: "No groups",
        minimumQueryLength: 0,
        maximumResults: 10,
        items: [
          {
            key: "reviewers",
            label: "Reviewers",
            searchText: "Reviewers",
            insertionText: "",
            structuredInsertions: [
              {
                kind: "person",
                reference: "person-1",
                accessibleText: "Alice",
                presentationText: "Alice",
              },
              {
                kind: "person",
                reference: "person-2",
                accessibleText: "Bob",
                presentationText: "Bob",
              },
              {
                kind: "person",
                reference: "person-1",
                accessibleText: "Alice",
                presentationText: "Alice",
              },
            ],
          },
        ],
      },
      {
        key: "teams",
        trigger: "%",
        sourceMode: "remote",
        insertionMode: "structured",
        structuredKinds: ["team"],
        supportsSpacesInSearch: false,
        onlyAt: null,
        emptyText: "No teams",
        minimumQueryLength: 1,
        maximumResults: 10,
        items: [],
      },
    ],
  }
  let structuredProviderCalls = 0
  const promptState = await createState(
    "inline-prompt",
    promptOptions,
    async (method, promptKey) => {
      if (method.startsWith("NotifyCommitted")) return true
      if (method === "QueryPromptAsync" && promptKey === "teams") {
        structuredProviderCalls += 1
        return [
          {
            key: "team-1",
            label: "Platform team",
            searchText: "Platform team",
            insertionText: "",
            structuredInsertions: [
              {
                kind: "team",
                reference: "team-1",
                accessibleText: "Platform team",
                presentationText: "Platform team",
              },
            ],
          },
        ]
      }
      return undefined
    },
  )
  focus(promptState)
  edit(promptState, "<p>@</p>")
  await waitUntil(() => Boolean(promptState.editor.querySelector(".lexxy-prompt-menu--visible")))
  const promptListbox = promptState.editor.querySelector('[role="listbox"]')
  const promptOption = promptState.editor.querySelector('[role="option"]')
  const promptActiveDescendant =
    promptState.editor.editorContentElement.getAttribute("aria-activedescendant")
  promptOption.click()
  await waitUntil(() => promptState.editor.value.includes("Alice"))
  const promptResult = {
    inserted: promptState.editor.value.includes("Alice"),
    listboxRole: promptListbox?.getAttribute("role"),
    optionRole: promptOption?.getAttribute("role"),
    activeDescendant: promptActiveDescendant,
  }
  edit(promptState, "<p>#</p>")
  await waitUntil(() => Boolean(promptState.editor.querySelector(".lexxy-prompt-menu--visible")))
  promptState.editor.querySelector('.lexxy-prompt-menu--visible [role="option"]').click()
  await waitUntil(() => !promptState.editor.querySelector(".lexxy-prompt-menu--visible"))
  promptResult.structuredReferences = Array.from(
    promptState.editor.value.matchAll(/sgid="([^"]+)"/g),
    (match) => match[1],
  )
  promptResult.structuredContentTypes = Array.from(
    promptState.editor.value.matchAll(/content-type="([^"]+)"/g),
    (match) => match[1],
  )
  promptResult.structuredHtml = promptState.editor.value
  focus(promptState)
  edit(promptState, "<p>%</p>")
  await waitUntil(() => Boolean(promptState.editor.querySelector(".lexxy-prompt-menu--visible")))
  edit(promptState, "<p>%te</p>")
  await waitUntil(() => structuredProviderCalls === 1)
  await waitUntil(() => Boolean(promptState.editor.querySelector(".lexxy-prompt-menu--visible")))
  promptState.editor.querySelector('.lexxy-prompt-menu--visible [role="option"]').click()
  await waitUntil(() => promptState.editor.value.includes('sgid="team-1"'))
  promptResult.providerStructured = {
    calls: structuredProviderCalls,
    inserted: promptState.editor.value.includes('content-type="application/vnd.lexxy.team"'),
  }
  bridge.dispose(promptState)

  const embedOptions = createOptions("embed")
  embedOptions.configuration = { ...embedOptions.configuration, embeds: true }
  const embedState = await createState("embed", embedOptions, async (method) =>
    method.startsWith("NotifyCommitted") ? true : undefined,
  )
  bridge.insertEmbed(
    embedState,
    {
      reference: "embed-1",
      accessibleText: "Example article",
      presentationText: "Example article",
    },
    embedState.runtime.documentGeneration,
  )
  await waitUntil(() => embedState.editor.value.includes('sgid="embed-1"'))
  bridge.updateRuntime(embedState, { ...embedState.runtime, readOnly: true })
  const readOnlyInsertion = bridge.insertEmbed(
    embedState,
    { reference: "blocked-read-only", accessibleText: "Blocked", presentationText: "Blocked" },
    embedState.runtime.documentGeneration,
  )
  bridge.updateRuntime(embedState, { ...embedState.runtime, readOnly: false, disabled: true })
  const disabledInsertion = bridge.insertEmbed(
    embedState,
    { reference: "blocked-disabled", accessibleText: "Blocked", presentationText: "Blocked" },
    embedState.runtime.documentGeneration,
  )
  const embedResult = {
    html: embedState.editor.value,
    referenceCount: (embedState.editor.value.match(/sgid="embed-1"/g) ?? []).length,
    contentType: embedState.editor.value.match(/content-type="([^"]+)"/)?.[1],
    readOnlyInsertion,
    disabledInsertion,
    blockedReferenceCount: (embedState.editor.value.match(/sgid="blocked-/g) ?? []).length,
  }
  bridge.dispose(embedState)

  globalThis.lexxyExtensionCleanupCount = 0
  const toolbarOptions = createOptions("typed-toolbar")
  toolbarOptions.configuration = {
    ...toolbarOptions.configuration,
    toolbarGroups: [
      {
        items: [
          { command: "undo", label: "Step back" },
          { command: "redo", label: null },
        ],
      },
      { items: [{ command: "bold", label: "Strong emphasis" }] },
    ],
    extensions: [
      {
        modulePath: "/lexxy-test-extension.js",
        factoryExport: "createProbeExtension",
        protocolVersion: 1,
        options: { marker: "isolated" },
      },
    ],
  }
  const toolbarState = await createState("typed-toolbar", toolbarOptions, async (method) =>
    method.startsWith("NotifyCommitted") ? true : undefined,
  )
  const toolbar = toolbarState.editor.toolbarElement
  const toolbarNames = Array.from(toolbar.querySelectorAll(":scope > [name]"), (item) =>
    item.getAttribute("name"),
  )
  const toolbarResult = {
    names: toolbarNames,
    boldLabel: toolbar.querySelector('[name="bold"]')?.getAttribute("aria-label"),
    undoLabel: toolbar.querySelector('[name="undo"]')?.getAttribute("aria-label"),
    extensionOption: toolbarState.editor.dataset.extensionOption,
    cleanupCount: 0,
  }
  bridge.dispose(toolbarState)
  toolbarResult.cleanupCount = globalThis.lexxyExtensionCleanupCount

  const originalFetch = window.fetch
  const attachmentRequests = []
  const attachmentCalls = []
  let attachmentHtml = ""
  let uploadCompletionNotified = false
  try {
    window.fetch = async (url, options = {}) => {
      attachmentRequests.push({ url: String(url), method: options.method || "GET" })
      if (String(url).endsWith("/token")) {
        return new Response(
          JSON.stringify({
            requestToken: "test-token",
            headerName: "RequestVerificationToken",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }

      return new Response(
        JSON.stringify({
          reference: "attachment_1",
          fileName: "notes.txt",
          contentType: "text/plain",
          byteLength: 5,
          previewable: false,
          downloadUrl: "/mock-attachments/attachment_1",
        }),
        { status: 201, headers: { "content-type": "application/json" } },
      )
    }
    const attachmentOptions = createOptions("attachments")
    attachmentOptions.configuration = {
      ...attachmentOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["text/plain"],
    }
    let attachmentState
    attachmentState = await createState("attachments", attachmentOptions, async (method, args) => {
      attachmentCalls.push({ method, args })
      if (
        method === "NotifyChangedAsync" &&
        attachmentState?.editor.value.includes("attachment_1")
      ) {
        uploadCompletionNotified = true
      }
      return method.startsWith("NotifyCommitted") ? true : undefined
    })
    attachmentState.editor.contents.uploadFiles([
      new File(["hello"], "notes.txt", { type: "text/plain" }),
    ])
    await waitUntil(() => attachmentState.editor.value.includes("attachment_1"))
    await waitUntil(() => uploadCompletionNotified)
    attachmentHtml = attachmentState.editor.value
    bridge.dispose(attachmentState)
  } finally {
    window.fetch = originalFetch
  }

  const deferredPreviewRequests = []
  let deferredPreviewValueBefore = ""
  let deferredPreviewValueAfter = ""
  let deferredPreviewRendered = false
  let hydratedPreviewRendered = false
  let remountedPreviewRendered = false
  let rejectedCrossOriginStatus = false
  let malformedUrlsTerminated = false
  let concurrentEditPreserved = false
  let previewStayedClean = false
  const deferredPreviewCalls = []
  const deferredPreviewUrl = "/mock-preview.svg"
  try {
    let statusCalls = 0
    window.fetch = async (url, options = {}) => {
      const request = {
        url: String(url),
        method: options.method || "GET",
        credentials: options.credentials ?? null,
      }
      deferredPreviewRequests.push(request)
      if (request.url.endsWith("/token")) {
        return new Response(
          JSON.stringify({
            requestToken: "test-token",
            headerName: "RequestVerificationToken",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }
      if (request.method === "POST") {
        return new Response(
          JSON.stringify({
            reference: "preview_1",
            fileName: "document.pdf",
            contentType: "application/pdf",
            byteLength: 5,
            previewable: true,
            downloadUrl: "/mock-attachments/preview_1",
            pendingPreview: true,
            previewStatusUrl: "/mock-attachments/preview_1/preview/status",
            previewWidth: 640,
            previewHeight: 480,
          }),
          { status: 201, headers: { "content-type": "application/json" } },
        )
      }
      if (request.url.endsWith("/preview/status")) {
        if (request.url.includes("concurrent_preview")) {
          return new Response(JSON.stringify({ state: "ready", previewUrl: deferredPreviewUrl }), {
            status: 200,
            headers: { "content-type": "application/json" },
          })
        }
        if (request.url.includes("malformed_ready")) {
          return new Response(JSON.stringify({ state: "ready", previewUrl: "http://[" }), {
            status: 200,
            headers: { "content-type": "application/json" },
          })
        }
        if (request.url.includes("hydrated_preview")) {
          return new Response(JSON.stringify({ state: "ready", previewUrl: deferredPreviewUrl }), {
            status: 200,
            headers: { "content-type": "application/json" },
          })
        }
        statusCalls += 1
        return statusCalls === 1
          ? new Response(JSON.stringify({ state: "pending" }), {
              status: 202,
              headers: { "content-type": "application/json", "Retry-After": "0" },
            })
          : new Response(
              JSON.stringify({
                state: "ready",
                previewUrl: deferredPreviewUrl,
                width: 800,
                height: 600,
              }),
              { status: 200, headers: { "content-type": "application/json" } },
            )
      }
      throw new Error(`Unexpected deferred preview request: ${request.url}`)
    }
    const previewOptions = createOptions("deferred-preview")
    previewOptions.configuration = {
      ...previewOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["application/pdf"],
    }
    const previewState = await createState("deferred-preview", previewOptions, async (method) => {
      deferredPreviewCalls.push(method)
      return method.startsWith("NotifyCommitted") ? true : undefined
    })
    previewState.editor.contents.uploadFiles([
      new File(["hello"], "document.pdf", { type: "application/pdf" }),
    ])
    await waitUntil(() => previewState.editor.value.includes("preview_1"))
    deferredPreviewValueBefore = previewState.editor.value
    await waitUntil(() => deferredPreviewCalls.some((method) => method === "NotifyChangedAsync"))
    await new Promise((resolve) => requestAnimationFrame(resolve))
    const cleanToken = `preview-clean-${crypto.randomUUID()}`
    bridge.prepareValue(previewState, cleanToken)
    const changedBeforeAcknowledge = deferredPreviewCalls.filter(
      (method) => method === "NotifyChangedAsync",
    ).length
    bridge.acknowledgePreparedValue(previewState, cleanToken)
    focus(previewState)
    await waitUntil(
      () =>
        deferredPreviewCalls.filter((method) => method === "NotifyChangedAsync").length >
        changedBeforeAcknowledge,
    )
    const revisionBeforePreview = previewState.revision
    const changedBeforePreview = deferredPreviewCalls.filter(
      (method) => method === "NotifyChangedAsync",
    ).length
    const commitsBeforePreview = deferredPreviewCalls.filter((method) =>
      method.startsWith("NotifyCommitted"),
    ).length
    const pendingAcknowledgeToken = `preview-race-${crypto.randomUUID()}`
    bridge.prepareValue(previewState, pendingAcknowledgeToken)
    await waitUntil(
      () =>
        deferredPreviewRequests.filter((request) => request.url.endsWith("/preview/status"))
          .length === 2,
      6000,
    )
    await waitUntil(() =>
      Boolean(
        previewState.editor.querySelector(
          `figure.attachment--preview img[src="${new URL(deferredPreviewUrl, location.href).href}"]`,
        ),
      ),
    )
    deferredPreviewRendered = true
    deferredPreviewValueAfter = previewState.editor.value
    await delay(50)
    previewStayedClean =
      !previewState.dirty &&
      previewState.revision === revisionBeforePreview &&
      deferredPreviewCalls.filter((method) => method === "NotifyChangedAsync").length ===
        changedBeforePreview &&
      deferredPreviewCalls.filter((method) => method.startsWith("NotifyCommitted")).length ===
        commitsBeforePreview
    bridge.acknowledgePreparedValue(previewState, pendingAcknowledgeToken)
    await waitUntil(() => previewState.notificationFrame === null)
    await bridge.reconfigure(
      previewState,
      {
        ...previewOptions,
        configuration: { ...previewOptions.configuration, placeholder: "after-preview" },
      },
      null,
      null,
    )
    await waitUntil(() =>
      Boolean(previewState.editor.querySelector("figure.attachment--preview img")),
    )
    remountedPreviewRendered = !previewState.dirty
    bridge.dispose(previewState)

    const hydratedOptions = createOptions("hydrated-deferred-preview")
    hydratedOptions.configuration = {
      ...hydratedOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["application/pdf"],
    }
    hydratedOptions.initialValue =
      '<lexxy-attachment sgid="hydrated_preview" previewable="true" ' +
      'url="/mock-attachments/hydrated_preview" alt="document.pdf" content-type="application/pdf" ' +
      'filename="document.pdf" pending-preview="true" ' +
      'preview-status-url="/mock-attachments/hydrated_preview/preview/status"></lexxy-attachment>'
    const hydratedState = await createState(
      "hydrated-deferred-preview",
      hydratedOptions,
      async (method) => (method.startsWith("NotifyCommitted") ? true : undefined),
    )
    await waitUntil(() =>
      deferredPreviewRequests.some((request) => request.url.includes("hydrated_preview")),
    )
    await waitUntil(() =>
      Boolean(hydratedState.editor.querySelector("figure.attachment--preview img")),
    )
    hydratedPreviewRendered = true
    bridge.dispose(hydratedState)

    const unsafeOptions = createOptions("unsafe-deferred-preview")
    unsafeOptions.configuration = {
      ...unsafeOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["application/pdf"],
    }
    unsafeOptions.initialValue =
      '<lexxy-attachment sgid="unsafe_preview" previewable="true" ' +
      'url="/mock-attachments/unsafe_preview" content-type="application/pdf" filename="unsafe.pdf" ' +
      'pending-preview="true" preview-status-url="https://attacker.invalid/status"></lexxy-attachment>'
    const unsafeState = await createState(
      "unsafe-deferred-preview",
      unsafeOptions,
      async (method) => (method.startsWith("NotifyCommitted") ? true : undefined),
    )
    await waitUntil(() => !unsafeState.editor.value.includes("preview-status-url"), 6000)
    rejectedCrossOriginStatus =
      !deferredPreviewRequests.some((request) => request.url.includes("attacker.invalid")) &&
      !unsafeState.editor.value.includes("preview-status-url")
    bridge.dispose(unsafeState)

    const malformedOptions = { ...unsafeOptions }
    malformedOptions.initialValue =
      '<lexxy-attachment sgid="malformed_status" previewable="true" ' +
      'url="/mock-attachments/malformed_status" content-type="application/pdf" filename="bad.pdf" ' +
      'pending-preview="true" preview-status-url="http://["></lexxy-attachment>' +
      '<lexxy-attachment sgid="malformed_ready" previewable="true" ' +
      'url="/mock-attachments/malformed_ready" content-type="application/pdf" filename="bad.pdf" ' +
      'pending-preview="true" preview-status-url="/mock-attachments/malformed_ready/preview/status"></lexxy-attachment>'
    const malformedState = await createState(
      "malformed-deferred-preview",
      malformedOptions,
      async (method) => (method.startsWith("NotifyCommitted") ? true : undefined),
    )
    await waitUntil(
      () =>
        deferredPreviewRequests.some((request) => request.url.includes("malformed_ready")) &&
        !malformedState.editor.value.includes("preview-status-url"),
      6000,
    )
    const malformedReadyRequests = deferredPreviewRequests.filter((request) =>
      request.url.includes("malformed_ready"),
    )
    malformedUrlsTerminated =
      malformedReadyRequests.length === 1 &&
      !malformedState.editor.value.includes("preview-status-url")
    bridge.dispose(malformedState)

    const concurrentCalls = []
    const concurrentOptions = { ...unsafeOptions }
    concurrentOptions.initialValue =
      '<lexxy-attachment sgid="concurrent_preview" previewable="true" ' +
      'url="/mock-attachments/concurrent_preview" content-type="application/pdf" filename="edit.pdf" ' +
      'caption="" pending-preview="true" ' +
      'preview-status-url="/mock-attachments/concurrent_preview/preview/status"></lexxy-attachment>'
    const concurrentState = await createState(
      "concurrent-deferred-preview",
      concurrentOptions,
      async (method) => {
        concurrentCalls.push(method)
        return method.startsWith("NotifyCommitted") ? true : undefined
      },
    )
    await delay(250)
    const revisionBeforeEdit = concurrentState.revision
    const changedBeforeEdit = concurrentCalls.filter(
      (method) => method === "NotifyChangedAsync",
    ).length
    edit(concurrentState, concurrentState.editor.value.replace('caption=""', 'caption="user"'))
    await waitUntil(() => concurrentState.revision > revisionBeforeEdit)
    await waitUntil(
      () =>
        concurrentCalls.filter((method) => method === "NotifyChangedAsync").length >
        changedBeforeEdit,
    )
    const userRevision = concurrentState.revision
    const userChangedCallbacks = concurrentCalls.filter(
      (method) => method === "NotifyChangedAsync",
    ).length
    await waitUntil(() =>
      deferredPreviewRequests.some((request) => request.url.includes("concurrent_preview")),
    )
    await delay(50)
    concurrentEditPreserved =
      concurrentState.dirty &&
      concurrentState.revision === userRevision &&
      concurrentCalls.filter((method) => method === "NotifyChangedAsync").length ===
        userChangedCallbacks &&
      concurrentState.editor.value.includes('caption="user"')
    bridge.dispose(concurrentState)
  } finally {
    window.fetch = originalFetch
  }

  let deferredPreviewAbortObserved = false
  let signalDeferredPreviewRequestStarted
  const deferredPreviewRequestStarted = new Promise((resolve) => {
    signalDeferredPreviewRequestStarted = resolve
  })
  try {
    window.fetch = async (url, options = {}) => {
      if (String(url).endsWith("/token")) {
        return new Response(
          JSON.stringify({
            requestToken: "test-token",
            headerName: "RequestVerificationToken",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }
      if ((options.method || "GET") === "POST") {
        return new Response(
          JSON.stringify({
            reference: "preview_abort",
            fileName: "document.pdf",
            contentType: "application/pdf",
            byteLength: 5,
            previewable: true,
            downloadUrl: "/mock-attachments/preview_abort",
            pendingPreview: true,
            previewStatusUrl: "/mock-attachments/preview_abort/preview/status",
          }),
          { status: 201, headers: { "content-type": "application/json" } },
        )
      }
      signalDeferredPreviewRequestStarted()
      return new Promise((resolve, reject) => {
        options.signal?.addEventListener("abort", () => {
          deferredPreviewAbortObserved = true
          reject(new DOMException("The operation was aborted.", "AbortError"))
        })
      })
    }
    const abortOptions = createOptions("deferred-preview-abort")
    abortOptions.configuration = {
      ...abortOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["application/pdf"],
    }
    const abortState = await createState("deferred-preview-abort", abortOptions, async (method) =>
      method.startsWith("NotifyCommitted") ? true : undefined,
    )
    abortState.editor.contents.uploadFiles([
      new File(["hello"], "document.pdf", { type: "application/pdf" }),
    ])
    await waitUntil(() => abortState.editor.value.includes("preview_abort"))
    await deferredPreviewRequestStarted
    bridge.dispose(abortState)
    await waitUntil(() => deferredPreviewAbortObserved)
  } finally {
    window.fetch = originalFetch
  }

  // An upload whose response arrives after a configuration remount must
  // delete the stored blob instead of orphaning it on a detached handle.
  const uploadRemountRequests = []
  const uploadRemountCalls = []
  let uploadRemountValue = ""
  try {
    let releaseUpload
    const uploadGate = new Promise((resolve) => {
      releaseUpload = resolve
    })
    window.fetch = async (url, options = {}) => {
      const method = options.method || "GET"
      uploadRemountRequests.push({ url: String(url), method })
      if (String(url).endsWith("/token")) {
        return new Response(
          JSON.stringify({
            requestToken: "test-token",
            headerName: "RequestVerificationToken",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }

      if (method === "POST") {
        // Deliberately ignore the abort signal: the response lands after
        // the remount has already replaced the editor instance.
        await uploadGate
        return new Response(
          JSON.stringify({
            reference: "attachment_2",
            fileName: "late.txt",
            contentType: "text/plain",
            byteLength: 4,
            previewable: false,
            downloadUrl: "/mock-attachments/attachment_2",
          }),
          { status: 201, headers: { "content-type": "application/json" } },
        )
      }

      return new Response(null, { status: 204 })
    }
    const uploadRemountOptions = createOptions("upload-remount")
    uploadRemountOptions.configuration = {
      ...uploadRemountOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["text/plain"],
    }
    const uploadRemountState = await createState(
      "upload-remount",
      uploadRemountOptions,
      async (method, ...args) => {
        uploadRemountCalls.push({ method, args })
        return method.startsWith("NotifyCommitted") ? true : undefined
      },
    )
    uploadRemountState.editor.contents.uploadFiles([
      new File(["late"], "late.txt", { type: "text/plain" }),
    ])
    await waitUntil(() => uploadRemountRequests.some((request) => request.method === "POST"))
    await bridge.reconfigure(
      uploadRemountState,
      {
        ...uploadRemountOptions,
        configuration: {
          ...uploadRemountOptions.configuration,
          placeholder: "after",
        },
      },
      null,
      null,
    )
    releaseUpload()
    await waitUntil(() => uploadRemountRequests.some((request) => request.method === "DELETE"))
    uploadRemountValue = uploadRemountState.editor.value
    bridge.dispose(uploadRemountState)
  } finally {
    window.fetch = originalFetch
  }

  // A remount aborts in-flight uploads; an abort must surface neither a
  // stored-object delete nor a user-facing error callback.
  const uploadAbortRequests = []
  const uploadAbortCalls = []
  let uploadAbortObserved = false
  try {
    window.fetch = (url, options = {}) => {
      const method = options.method || "GET"
      uploadAbortRequests.push({ url: String(url), method })
      if (String(url).endsWith("/token")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              requestToken: "test-token",
              headerName: "RequestVerificationToken",
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          ),
        )
      }

      return new Promise((resolve, reject) => {
        options.signal?.addEventListener("abort", () => {
          uploadAbortObserved = true
          reject(new DOMException("The operation was aborted.", "AbortError"))
        })
      })
    }
    const uploadAbortOptions = createOptions("upload-abort")
    uploadAbortOptions.configuration = {
      ...uploadAbortOptions.configuration,
      attachments: true,
      attachmentEndpoint: "/mock-attachments",
      permittedAttachmentTypes: ["text/plain"],
    }
    const uploadAbortState = await createState(
      "upload-abort",
      uploadAbortOptions,
      async (method, ...args) => {
        uploadAbortCalls.push({ method, args })
        return method.startsWith("NotifyCommitted") ? true : undefined
      },
    )
    uploadAbortState.editor.contents.uploadFiles([
      new File(["gone"], "gone.txt", { type: "text/plain" }),
    ])
    await waitUntil(() => uploadAbortRequests.some((request) => request.method === "POST"))
    await bridge.reconfigure(
      uploadAbortState,
      {
        ...uploadAbortOptions,
        configuration: {
          ...uploadAbortOptions.configuration,
          placeholder: "after",
        },
      },
      null,
      null,
    )
    await waitUntil(() => uploadAbortState.attachmentControllers.size === 0)
    bridge.dispose(uploadAbortState)
  } finally {
    window.fetch = originalFetch
  }
  return {
    stream: streamResult,
    debounce: debounceResult,
    debounceRemount: debounceRemountResult,
    size: sizeResult,
    commands: { readableText },
    prompts: promptResult,
    embeds: embedResult,
    toolbar: toolbarResult,
    attachments: { attachmentHtml, attachmentRequests, uploadCompletionNotified },
    deferredPreview: {
      requests: deferredPreviewRequests,
      valueBefore: deferredPreviewValueBefore,
      valueAfter: deferredPreviewValueAfter,
      rendered: deferredPreviewRendered,
      hydratedRendered: hydratedPreviewRendered,
      remountedRendered: remountedPreviewRendered,
      rejectedCrossOriginStatus,
      malformedUrlsTerminated,
      concurrentEditPreserved,
      stayedClean: previewStayedClean,
      abortObserved: deferredPreviewAbortObserved,
    },
    uploadRemount: {
      requests: uploadRemountRequests,
      value: uploadRemountValue,
      errorCalls: uploadRemountCalls.filter((call) => call.method === "NotifyErrorAsync").length,
    },
    uploadAbort: {
      requests: uploadAbortRequests,
      aborted: uploadAbortObserved,
      errorCalls: uploadAbortCalls.filter((call) => call.method === "NotifyErrorAsync").length,
    },
    snapshots: {
      retainedBeforeExpiry,
      retainedAfterExpiry,
      retainedAfterAcknowledgement,
      boundError,
      acknowledgementAfterExpiry,
      committedValueAfterExpiry,
      retainedBaseline,
    },
  }
}
