window.runLexxyBoundaryRegressionProbe = async () => {
  const { bridge, createOptions, createState, edit, waitUntil } = window.lexxyRegressionProbe

  const callsFor = []
  const first = await createState(
    "isolation-first",
    createOptions("isolation-first"),
    async (method, ...args) => {
      callsFor.push({ owner: "first", method, args })
      return method.startsWith("NotifyCommitted") ? true : undefined
    },
  )
  const second = await createState(
    "isolation-second",
    createOptions("isolation-second"),
    async (method, ...args) => {
      callsFor.push({ owner: "second", method, args })
      return method.startsWith("NotifyCommitted") ? true : undefined
    },
  )
  const firstChangedCallbacksBeforeEdit = callsFor.filter(
    (call) => call.owner === "first" && call.method === "NotifyChangedAsync",
  ).length
  edit(first, "<p>first-only</p>")
  await waitUntil(
    () =>
      callsFor.filter((call) => call.owner === "first" && call.method === "NotifyChangedAsync")
        .length > firstChangedCallbacksBeforeEdit,
  )
  const secondValueBeforeDispose = second.editor.value
  const firstEditor = first.editor
  bridge.updateRuntime(first, { ...first.runtime, readOnly: true })
  const runtimePreservedEditor =
    first.editor === firstEditor && first.editor.classList.contains("lexxy-editor--readonly")
  await bridge.reconfigure(
    first,
    {
      ...createOptions("isolation-first"),
      configuration: {
        ...createOptions("isolation-first").configuration,
        placeholder: "remounted",
      },
      runtime: first.runtime,
    },
    null,
    null,
  )
  const configurationReplacedEditor =
    first.editor !== null && first.editor !== firstEditor && first.editor.isConnected
  const firstHost = first.host
  bridge.dispose(first)
  const secondChangedCallbacksBeforeEdit = callsFor.filter(
    (call) => call.owner === "second" && call.method === "NotifyChangedAsync",
  ).length
  edit(second, "<p>second-survives</p>")
  await waitUntil(
    () =>
      callsFor.filter((call) => call.owner === "second" && call.method === "NotifyChangedAsync")
        .length > secondChangedCallbacksBeforeEdit,
  )
  bridge.focus(second)
  await waitUntil(
    () => document.activeElement === second.editor || second.editor.matches(":focus-within"),
  )
  const isolation = {
    secondValueBeforeDispose,
    secondValueAfterDispose: second.editor.value,
    firstCallbacks: callsFor.filter((call) => call.owner === "first").length,
    secondCallbacks: callsFor.filter((call) => call.owner === "second").length,
    firstChangedCallbacksBeforeEdit,
    firstChangedCallbacksAfterEdit: callsFor.filter(
      (call) => call.owner === "first" && call.method === "NotifyChangedAsync",
    ).length,
    secondChangedCallbacksBeforeEdit,
    secondChangedCallbacksAfterEdit: callsFor.filter(
      (call) => call.owner === "second" && call.method === "NotifyChangedAsync",
    ).length,
    runtimePreservedEditor,
    configurationReplacedEditor,
    disposedDomEmpty: firstHost.childElementCount === 0,
    survivingEditorFocused:
      document.activeElement === second.editor || second.editor.matches(":focus-within"),
  }
  bridge.dispose(second)

  const attachmentOptions = (name, attachmentEndpoint = "/boundary-attachments") => {
    const options = createOptions(name)
    options.configuration = {
      ...options.configuration,
      attachments: true,
      attachmentEndpoint,
      permittedAttachmentTypes: ["text/plain"],
    }
    return options
  }
  const uploadFile = (state, name, contents = name) => {
    state.editor.contents.uploadFiles([new File([contents], name, { type: "text/plain" })])
  }
  const originalFetch = window.fetch

  const successfulRequests = []
  const successfulCalls = []
  let nextReference = 1
  let tokenFetches = 0
  try {
    window.fetch = async (url, options = {}) => {
      const method = options.method || "GET"
      if (String(url).endsWith("/token")) {
        tokenFetches += 1
        successfulRequests.push({ url: String(url), method, credentials: options.credentials })
        return new Response(
          JSON.stringify({
            requestToken: String(url).startsWith("/replacement-boundary-attachments")
              ? "replacement-token"
              : "boundary-token",
            headerName: "X-Boundary-Token",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }

      const file = options.body?.get?.("file")
      successfulRequests.push({
        url: String(url),
        method,
        credentials: options.credentials,
        token: options.headers?.["X-Boundary-Token"],
        isFormData: options.body instanceof FormData,
        fileName: file?.name,
        fileType: file?.type,
        fileText: file ? await file.text() : null,
      })
      const reference = `boundary_${nextReference++}`
      return new Response(
        JSON.stringify({
          reference,
          fileName: file.name,
          contentType: file.type,
          byteLength: file.size,
          previewable: false,
          downloadUrl: `/boundary-attachments/${reference}`,
        }),
        { status: 201, headers: { "content-type": "application/json" } },
      )
    }
    const state = await createState(
      "attachment-contract",
      attachmentOptions("attachment-contract"),
      async (method, ...args) => {
        successfulCalls.push({ method, args })
        return method.startsWith("NotifyCommitted") ? true : undefined
      },
    )
    uploadFile(state, "first.txt", "first-body")
    uploadFile(state, "second.txt", "second-body")
    await waitUntil(
      () => state.editor.value.includes("boundary_1") && state.editor.value.includes("boundary_2"),
    )
    await bridge.reconfigure(
      state,
      attachmentOptions("attachment-contract", "/replacement-boundary-attachments"),
      null,
      null,
    )
    uploadFile(state, "replacement.txt", "replacement-body")
    await waitUntil(() => state.editor.value.includes("boundary_3"))
    var attachmentContract = {
      tokenFetches,
      requests: successfulRequests,
      insertedBoth:
        state.editor.value.includes("boundary_1") &&
        state.editor.value.includes("boundary_2") &&
        state.editor.value.includes("boundary_3"),
      errorCalls: successfulCalls.filter((call) => call.method === "NotifyErrorAsync").length,
    }
    bridge.dispose(state)
  } finally {
    window.fetch = originalFetch
  }

  const stalePromiseRequests = []
  const stalePromiseCalls = []
  let rejectStaleToken
  let stalePromiseReference = 1
  try {
    window.fetch = async (url, options = {}) => {
      const requestUrl = String(url)
      const method = options.method || "GET"
      stalePromiseRequests.push({
        url: requestUrl,
        method,
        token: options.headers?.["X-Stale-Promise-Token"],
      })

      if (requestUrl === "/stale-token-attachments/token") {
        return new Promise((resolve, reject) => {
          rejectStaleToken = () => reject(new DOMException("Aborted", "AbortError"))
        })
      }

      if (requestUrl.endsWith("/token")) {
        return new Response(
          JSON.stringify({
            requestToken: "replacement-stale-token",
            headerName: "X-Stale-Promise-Token",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }

      const file = options.body.get("file")
      const reference = `stale_promise_${stalePromiseReference++}`
      return new Response(
        JSON.stringify({
          reference,
          fileName: file.name,
          contentType: file.type,
          byteLength: file.size,
          previewable: false,
          downloadUrl: `/replacement-stale-token-attachments/${reference}`,
        }),
        { status: 201, headers: { "content-type": "application/json" } },
      )
    }

    const state = await createState(
      "stale-token-promise",
      attachmentOptions("stale-token-promise", "/stale-token-attachments"),
      async (method, ...args) => {
        stalePromiseCalls.push({ method, args })
        return method.startsWith("NotifyCommitted") ? true : undefined
      },
    )
    uploadFile(state, "stale.txt")
    await waitUntil(() => rejectStaleToken !== undefined)
    await bridge.reconfigure(
      state,
      attachmentOptions("stale-token-promise", "/replacement-stale-token-attachments"),
      null,
      null,
    )
    uploadFile(state, "replacement-first.txt")
    await waitUntil(() => state.editor.value.includes("stale_promise_1"))
    rejectStaleToken()
    await waitUntil(() => state.attachmentControllers.size === 0)
    uploadFile(state, "replacement-second.txt")
    await waitUntil(() => state.editor.value.includes("stale_promise_2"))
    var staleTokenPromise = {
      requests: stalePromiseRequests,
      insertedBoth:
        state.editor.value.includes("stale_promise_1") &&
        state.editor.value.includes("stale_promise_2"),
      errorCalls: stalePromiseCalls.filter((call) => call.method === "NotifyErrorAsync").length,
    }
    bridge.dispose(state)
  } finally {
    window.fetch = originalFetch
  }

  let rejectedMimeRequests = 0
  try {
    window.fetch = async () => {
      rejectedMimeRequests += 1
      throw new Error("Rejected MIME type must not reach the transport.")
    }
    const state = await createState(
      "rejected-mime",
      attachmentOptions("rejected-mime"),
      async () => undefined,
    )
    state.editor.contents.uploadFiles([new File(["image"], "image.png", { type: "image/png" })])
    const rejectedMime = {
      requests: rejectedMimeRequests,
      controllers: state.attachmentControllers.size,
      unchangedValue: state.editor.value === "<p>initial</p>",
    }
    bridge.dispose(state)
    var rejectedMimeResult = rejectedMime
  } finally {
    window.fetch = originalFetch
  }

  let isolatedTokenFetches = 0
  let isolatedUploads = 0
  try {
    window.fetch = async (url, options = {}) => {
      if (String(url).endsWith("/token")) {
        isolatedTokenFetches += 1
        return new Response(
          JSON.stringify({
            requestToken: `isolated-${isolatedTokenFetches}`,
            headerName: "X-Isolated-Token",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        )
      }
      isolatedUploads += 1
      const file = options.body.get("file")
      return new Response(
        JSON.stringify({
          reference: `isolated_${isolatedUploads}`,
          fileName: file.name,
          contentType: file.type,
          byteLength: file.size,
          previewable: false,
          downloadUrl: `/boundary-attachments/isolated_${isolatedUploads}`,
        }),
        { status: 201, headers: { "content-type": "application/json" } },
      )
    }
    const left = await createState("token-left", attachmentOptions("token-left"), async (method) =>
      method.startsWith("NotifyCommitted") ? true : undefined,
    )
    const right = await createState(
      "token-right",
      attachmentOptions("token-right"),
      async (method) => (method.startsWith("NotifyCommitted") ? true : undefined),
    )
    uploadFile(left, "left.txt")
    uploadFile(right, "right.txt")
    await waitUntil(
      () => left.editor.value.includes("isolated_") && right.editor.value.includes("isolated_"),
    )
    var perEditorTokens = {
      tokenFetches: isolatedTokenFetches,
      uploads: isolatedUploads,
      valuesIsolated:
        left.editor.value.includes("left.txt") &&
        !left.editor.value.includes("right.txt") &&
        right.editor.value.includes("right.txt") &&
        !right.editor.value.includes("left.txt"),
    }
    bridge.dispose(left)
    bridge.dispose(right)
  } finally {
    window.fetch = originalFetch
  }

  const runFailure = async (name, fetchImplementation) => {
    const requests = []
    const calls = []
    try {
      window.fetch = async (url, options = {}) => {
        requests.push({ url: String(url), method: options.method || "GET" })
        return fetchImplementation(url, options)
      }
      const state = await createState(name, attachmentOptions(name), async (method, ...args) => {
        calls.push({ method, args })
        return method.startsWith("NotifyCommitted") ? true : undefined
      })
      uploadFile(state, `${name}.txt`)
      await waitUntil(() => calls.some((call) => call.method === "NotifyErrorAsync"))
      const result = {
        requests,
        errorMessages: calls
          .filter((call) => call.method === "NotifyErrorAsync")
          .map((call) => call.args[0]),
        containsAttachment: state.editor.value.includes("<lexxy-attachment"),
        containsFailureName: state.editor.value.includes(`${name}.txt`),
        controllers: state.attachmentControllers.size,
      }
      bridge.dispose(state)
      return result
    } finally {
      window.fetch = originalFetch
    }
  }

  const tokenFailure = await runFailure("token-failure", async (url) => {
    if (!String(url).endsWith("/token")) {
      throw new Error("Upload must not run after token failure.")
    }
    return new Response(JSON.stringify({ detail: "Token rejected." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    })
  })
  const uploadFailure = await runFailure("upload-failure", async (url) => {
    if (String(url).endsWith("/token")) {
      return new Response(
        JSON.stringify({
          requestToken: "failure-token",
          headerName: "X-Failure-Token",
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      )
    }
    return new Response(JSON.stringify({ detail: "Content inspection failed." }), {
      status: 422,
      headers: { "content-type": "application/json" },
    })
  })
  const invalidReference = await runFailure("invalid-reference", async (url) => {
    if (String(url).endsWith("/token")) {
      return new Response(
        JSON.stringify({
          requestToken: "invalid-token",
          headerName: "X-Invalid-Token",
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      )
    }
    return new Response(
      JSON.stringify({
        reference: "invalid/reference",
        fileName: "invalid.txt",
        contentType: "text/plain",
        byteLength: 7,
        previewable: false,
        downloadUrl: "/invalid",
      }),
      { status: 201, headers: { "content-type": "application/json" } },
    )
  })

  let disposeAbortObserved = false
  let disposeUploadStarted = false
  const disposeCalls = []
  try {
    window.fetch = (url, options = {}) => {
      if (String(url).endsWith("/token")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              requestToken: "dispose-token",
              headerName: "X-Dispose-Token",
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          ),
        )
      }
      disposeUploadStarted = true
      return new Promise((resolve, reject) => {
        options.signal.addEventListener("abort", () => {
          disposeAbortObserved = true
          reject(new DOMException("Aborted", "AbortError"))
        })
      })
    }
    const state = await createState(
      "dispose-upload",
      attachmentOptions("dispose-upload"),
      async (method, ...args) => disposeCalls.push({ method, args }),
    )
    uploadFile(state, "dispose.txt")
    await waitUntil(() => disposeUploadStarted)
    bridge.dispose(state)
    await waitUntil(() => disposeAbortObserved && state.attachmentControllers.size === 0)
  } finally {
    window.fetch = originalFetch
  }

  return {
    isolation,
    attachmentContract,
    staleTokenPromise,
    rejectedMime: rejectedMimeResult,
    perEditorTokens,
    tokenFailure,
    uploadFailure,
    invalidReference,
    disposeUpload: {
      aborted: disposeAbortObserved,
      errorCalls: disposeCalls.filter((call) => call.method === "NotifyErrorAsync").length,
    },
  }
}
