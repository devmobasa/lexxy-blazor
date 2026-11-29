window.runLexxyCoreRegressionProbe = async () => {
  const bridge = await import(`/_content/Lexxy.Blazor/lexxy-blazor.js?regression=${Date.now()}`)
  const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))
  const waitUntil = async (predicate) => {
    const deadline = performance.now() + 10000
    while (!predicate()) {
      if (performance.now() > deadline) {
        throw new Error("Timed out waiting for a bridge regression condition.")
      }

      await delay(10)
    }
  }

  const createOptions = (name, runtime = {}) => ({
    initialValue: "<p>initial</p>",
    configuration: {
      editorId: `probe-${name}`,
      editorClass: "lexxy-content",
      placeholder: "before",
      autoFocus: false,
      required: false,
      name: null,
      tabIndex: null,
      autoCapitalize: null,
      richText: true,
      markdown: true,
      multiLine: true,
      toolbar: true,
      attachments: false,
      attachmentEndpoint: null,
      permittedAttachmentTypes: null,
      attributes: {},
    },
    runtime: {
      accessibleLabel: `Regression editor ${name}`,
      updateMode: "onBlur",
      debounceDelayMilliseconds: 25,
      debounceMaximumWaitMilliseconds: 100,
      streamThresholdBytes: 16384,
      maximumDocumentBytes: 1048576,
      documentGeneration: 1,
      disabled: false,
      readOnly: false,
      ...runtime,
    },
  })

  const createState = async (name, options, invokeMethodAsync) => {
    const host = document.createElement("div")
    host.dataset.probe = name
    document.body.append(host)
    const creationToken = `create-${name}-${crypto.randomUUID()}`
    const snapshotToken = `initial-${name}-${crypto.randomUUID()}`
    const state = await bridge.create(host, options, creationToken, snapshotToken)
    if (!bridge.claimCreate(state, creationToken)) {
      throw new Error(`Could not claim ${name}.`)
    }

    bridge.releasePreparedValue(state, snapshotToken)
    bridge.attachDotNetReference(state, { invokeMethodAsync })
    return state
  }

  const edit = (state, html) => {
    state.editor.value = html
    state.editor.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
  }
  const focus = (state) => {
    state.editor.dispatchEvent(new CustomEvent("lexxy:focus", { bubbles: true }))
  }
  const blur = (state) => {
    state.editor.dispatchEvent(new CustomEvent("lexxy:blur", { bubbles: true }))
  }

  // Form validation must observe the editor value from the same submit
  // gesture, even while the asynchronous .NET commit is still in flight.
  const form = document.createElement("form")
  const formHost = document.createElement("div")
  const formButton = document.createElement("button")
  formButton.type = "submit"
  form.append(formHost, formButton)
  document.body.append(form)
  let releaseFormCommit
  let formCommitGate = new Promise((resolve) => {
    releaseFormCommit = resolve
  })
  const formCalls = []
  let observedFormSubmissions = 0
  let observedFormSubmitter = null
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    observedFormSubmissions += 1
    observedFormSubmitter = event.submitter
  })
  const formOptions = createOptions("form-submit")
  const formCreationToken = `create-form-${crypto.randomUUID()}`
  const formSnapshotToken = `initial-form-${crypto.randomUUID()}`
  const formState = await bridge.create(formHost, formOptions, formCreationToken, formSnapshotToken)
  if (!bridge.claimCreate(formState, formCreationToken)) {
    throw new Error("Could not claim form-submit.")
  }

  bridge.releasePreparedValue(formState, formSnapshotToken)
  bridge.attachDotNetReference(formState, {
    invokeMethodAsync: async (method, ...args) => {
      formCalls.push({ method, args })
      if (method.startsWith("NotifyCommitted")) {
        await formCommitGate
        return true
      }

      return undefined
    },
  })
  edit(formState, "<p>submitted value</p>")
  form.requestSubmit(formButton)
  await waitUntil(() => formCalls.some((call) => call.method.startsWith("NotifyCommitted")))
  const formSubmissionsBeforeCommit = observedFormSubmissions
  releaseFormCommit()
  await waitUntil(() => observedFormSubmissions === 1)
  const originalSubmitterPreserved = observedFormSubmitter === formButton

  formCommitGate = new Promise((resolve) => {
    releaseFormCommit = resolve
  })
  edit(formState, "<p>second submitted value</p>")
  form.requestSubmit(formButton)
  await waitUntil(
    () => formCalls.filter((call) => call.method.startsWith("NotifyCommitted")).length === 2,
  )
  formButton.remove()
  releaseFormCommit()
  await waitUntil(() => !formState.dirty)
  await delay(25)
  const formSubmission = {
    beforeCommit: formSubmissionsBeforeCommit,
    afterCommit: observedFormSubmissions,
    originalSubmitterPreserved,
    detachedSubmitterAborted: observedFormSubmissions === 1,
    dirty: formState.dirty,
  }
  bridge.dispose(formState)
  form.remove()

  const remountCalls = []
  const remountOptions = createOptions("remount")
  const remountState = await createState("remount", remountOptions, async (method, ...args) => {
    remountCalls.push({ method, args })
    if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
      return true
    }

    return undefined
  })
  focus(remountState)
  edit(remountState, "<p>dirty-remount</p>")
  await bridge.reconfigure(
    remountState,
    {
      ...remountOptions,
      configuration: {
        ...remountOptions.configuration,
        placeholder: "after",
      },
    },
    null,
    null,
  )
  await waitUntil(() =>
    remountCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  const remountCommit = remountCalls.find(
    (call) =>
      call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
  )
  const remountResult = {
    blurCount: remountCalls.filter((call) => call.method === "NotifyBlurAsync").length,
    commitCount: remountCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    committedHtml:
      remountCommit.method === "NotifyCommittedAsync" ? remountCommit.args[0] : "<stream>",
    dirty: remountState.dirty,
    focused: remountState.focused,
  }
  bridge.dispose(remountState)

  const cleanRemountCalls = []
  const cleanRemountOptions = createOptions("clean-remount")
  const cleanRemountState = await createState(
    "clean-remount",
    cleanRemountOptions,
    async (method, ...args) => {
      cleanRemountCalls.push({ method, args })
      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  )
  const canonicalizedRemountValue = "<p>canonicalized-remount</p>"
  const canonicalizeDuringInitialization = (event) => {
    event.target.value = canonicalizedRemountValue
    event.target.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
  }
  cleanRemountState.host.addEventListener("lexxy:initialize", canonicalizeDuringInitialization, {
    capture: true,
    once: true,
  })
  focus(cleanRemountState)
  await bridge.reconfigure(
    cleanRemountState,
    {
      ...cleanRemountOptions,
      configuration: {
        ...cleanRemountOptions.configuration,
        placeholder: "after",
      },
    },
    null,
    null,
  )
  await waitUntil(() =>
    cleanRemountCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  const cleanRemountCommit = cleanRemountCalls.find(
    (call) =>
      call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
  )
  const cleanRemountResult = {
    blurCount: cleanRemountCalls.filter((call) => call.method === "NotifyBlurAsync").length,
    commitCount: cleanRemountCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    committedHtml:
      cleanRemountCommit.method === "NotifyCommittedAsync"
        ? cleanRemountCommit.args[0]
        : "<stream>",
    dirty: cleanRemountState.dirty,
  }
  bridge.dispose(cleanRemountState)

  const callbackRemountCalls = []
  const callbackRemountOptions = createOptions("callback-remount")
  let callbackRemountState
  callbackRemountState = await createState(
    "callback-remount",
    callbackRemountOptions,
    async (method, ...args) => {
      callbackRemountCalls.push({ method, args })
      if (method === "NotifyBlurAsync") {
        callbackRemountState.host.addEventListener(
          "lexxy:initialize",
          (event) => {
            event.target.value = "<p>callback-remount-canonical</p>"
            event.target.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
          },
          { capture: true, once: true },
        )
        await bridge.reconfigure(
          callbackRemountState,
          {
            ...callbackRemountOptions,
            configuration: {
              ...callbackRemountOptions.configuration,
              placeholder: "after",
            },
          },
          null,
          null,
        )
      }

      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  )
  focus(callbackRemountState)
  edit(callbackRemountState, "<p>dirty-before-callback-remount</p>")
  blur(callbackRemountState)
  await waitUntil(() =>
    callbackRemountCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  const callbackRemountCommit = callbackRemountCalls.find(
    (call) =>
      call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
  )
  const callbackRemountResult = {
    blurCount: callbackRemountCalls.filter((call) => call.method === "NotifyBlurAsync").length,
    commitCount: callbackRemountCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    committedHtml:
      callbackRemountCommit.method === "NotifyCommittedAsync"
        ? callbackRemountCommit.args[0]
        : "<stream>",
    dirty: callbackRemountState.dirty,
  }
  bridge.dispose(callbackRemountState)

  const syntheticCallbackRemountCalls = []
  const syntheticCallbackRemountOptions = createOptions("synthetic-callback-remount")
  let syntheticCallbackRemountState
  syntheticCallbackRemountState = await createState(
    "synthetic-callback-remount",
    syntheticCallbackRemountOptions,
    async (method, ...args) => {
      syntheticCallbackRemountCalls.push({ method, args })
      if (method === "NotifyBlurAsync") {
        syntheticCallbackRemountState.host.addEventListener(
          "lexxy:initialize",
          (event) => {
            event.target.value = "<p>synthetic-callback-canonical</p>"
            event.target.dispatchEvent(new CustomEvent("lexxy:change", { bubbles: true }))
          },
          { capture: true, once: true },
        )
        await bridge.reconfigure(
          syntheticCallbackRemountState,
          {
            ...syntheticCallbackRemountOptions,
            configuration: {
              ...syntheticCallbackRemountOptions.configuration,
              placeholder: "second-remount",
            },
          },
          null,
          null,
        )
      }

      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  )
  focus(syntheticCallbackRemountState)
  edit(syntheticCallbackRemountState, "<p>dirty-before-synthetic-callback</p>")
  await bridge.reconfigure(
    syntheticCallbackRemountState,
    {
      ...syntheticCallbackRemountOptions,
      configuration: {
        ...syntheticCallbackRemountOptions.configuration,
        placeholder: "first-remount",
      },
    },
    null,
    null,
  )
  await waitUntil(() =>
    syntheticCallbackRemountCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  const syntheticCallbackRemountCommit = syntheticCallbackRemountCalls.find(
    (call) =>
      call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
  )
  const syntheticCallbackRemountResult = {
    blurCount: syntheticCallbackRemountCalls.filter((call) => call.method === "NotifyBlurAsync")
      .length,
    commitCount: syntheticCallbackRemountCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    committedHtml:
      syntheticCallbackRemountCommit.method === "NotifyCommittedAsync"
        ? syntheticCallbackRemountCommit.args[0]
        : "<stream>",
    dirty: syntheticCallbackRemountState.dirty,
  }
  bridge.dispose(syntheticCallbackRemountState)

  const refocusCalls = []
  const refocusOptions = createOptions("refocus")
  const refocusState = await createState("refocus", refocusOptions, async (method, ...args) => {
    refocusCalls.push({ method, args })
    if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
      return true
    }

    return undefined
  })
  focus(refocusState)
  edit(refocusState, "<p>dirty-refocus</p>")
  await bridge.reconfigure(
    refocusState,
    {
      ...refocusOptions,
      configuration: {
        ...refocusOptions.configuration,
        placeholder: "after",
      },
    },
    null,
    null,
  )
  focus(refocusState)
  blur(refocusState)
  await waitUntil(() =>
    refocusCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  await delay(30)
  const refocusResult = {
    blurCount: refocusCalls.filter((call) => call.method === "NotifyBlurAsync").length,
    commitCount: refocusCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
  }
  bridge.dispose(refocusState)

  const slowRemountCalls = []
  let releaseSlowRemountBlur
  let slowRemountBlurStarted = false
  const slowRemountBlurGate = new Promise((resolve) => {
    releaseSlowRemountBlur = resolve
  })
  const slowRemountOptions = createOptions("slow-remount")
  const slowRemountState = await createState(
    "slow-remount",
    slowRemountOptions,
    async (method, ...args) => {
      slowRemountCalls.push({ method, args })
      if (method === "NotifyBlurAsync" && !slowRemountBlurStarted) {
        slowRemountBlurStarted = true
        await slowRemountBlurGate
      }

      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  )
  focus(slowRemountState)
  edit(slowRemountState, "<p>dirty-slow-remount</p>")
  await bridge.reconfigure(
    slowRemountState,
    {
      ...slowRemountOptions,
      configuration: {
        ...slowRemountOptions.configuration,
        placeholder: "after",
      },
    },
    null,
    null,
  )
  await waitUntil(() => slowRemountBlurStarted)
  focus(slowRemountState)
  bridge.updateRuntime(slowRemountState, {
    ...slowRemountState.runtime,
    updateMode: "explicit",
  })
  blur(slowRemountState)
  releaseSlowRemountBlur()
  await waitUntil(
    () => slowRemountCalls.filter((call) => call.method === "NotifyBlurAsync").length === 2,
  )
  await delay(30)
  const slowRemountResult = {
    blurCount: slowRemountCalls.filter((call) => call.method === "NotifyBlurAsync").length,
    commitCount: slowRemountCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    dirty: slowRemountState.dirty,
  }
  bridge.dispose(slowRemountState)

  const preAttachmentCalls = []
  const preAttachmentOptions = createOptions("pre-attachment")
  const preAttachmentHost = document.createElement("div")
  document.body.append(preAttachmentHost)
  const preAttachmentCreationToken = `create-pre-${crypto.randomUUID()}`
  const preAttachmentSnapshotToken = `initial-pre-${crypto.randomUUID()}`
  const preAttachmentState = await bridge.create(
    preAttachmentHost,
    preAttachmentOptions,
    preAttachmentCreationToken,
    preAttachmentSnapshotToken,
  )
  if (!bridge.claimCreate(preAttachmentState, preAttachmentCreationToken)) {
    throw new Error("Could not claim the pre-attachment probe.")
  }
  bridge.releasePreparedValue(preAttachmentState, preAttachmentSnapshotToken)
  edit(preAttachmentState, "<p>dirty-before-attachment</p>")
  focus(preAttachmentState)
  blur(preAttachmentState)
  await delay(0)
  bridge.attachDotNetReference(preAttachmentState, {
    invokeMethodAsync: async (method, ...args) => {
      preAttachmentCalls.push({ method, args })
      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  })
  await waitUntil(() =>
    preAttachmentCalls.some(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ),
  )
  const orderedPreAttachmentCalls = preAttachmentCalls
    .map((call) => call.method)
    .filter(
      (method) =>
        method === "NotifyFocusAsync" ||
        method === "NotifyBlurAsync" ||
        method === "NotifyCommittedAsync" ||
        method === "NotifyCommittedFromStreamAsync",
    )
  const preAttachmentResult = {
    orderedCalls: orderedPreAttachmentCalls,
    dirty: preAttachmentState.dirty,
  }
  bridge.dispose(preAttachmentState)

  const preAttachmentModeCalls = []
  const preAttachmentModeOptions = createOptions("pre-attachment-mode")
  const preAttachmentModeHost = document.createElement("div")
  document.body.append(preAttachmentModeHost)
  const preAttachmentModeCreationToken = `create-pre-mode-${crypto.randomUUID()}`
  const preAttachmentModeSnapshotToken = `initial-pre-mode-${crypto.randomUUID()}`
  const preAttachmentModeState = await bridge.create(
    preAttachmentModeHost,
    preAttachmentModeOptions,
    preAttachmentModeCreationToken,
    preAttachmentModeSnapshotToken,
  )
  if (!bridge.claimCreate(preAttachmentModeState, preAttachmentModeCreationToken)) {
    throw new Error("Could not claim the pre-attachment mode-change probe.")
  }
  bridge.releasePreparedValue(preAttachmentModeState, preAttachmentModeSnapshotToken)
  edit(preAttachmentModeState, "<p>dirty-before-mode-change</p>")
  focus(preAttachmentModeState)
  blur(preAttachmentModeState)
  await delay(0)
  bridge.attachDotNetReference(preAttachmentModeState, {
    invokeMethodAsync: async (method, ...args) => {
      preAttachmentModeCalls.push({ method, args })
      if (method === "NotifyBlurAsync") {
        bridge.updateRuntime(preAttachmentModeState, {
          ...preAttachmentModeState.runtime,
          updateMode: "explicit",
        })
      }

      if (method === "NotifyCommittedAsync" || method === "NotifyCommittedFromStreamAsync") {
        return true
      }

      return undefined
    },
  })
  await waitUntil(() => preAttachmentModeCalls.some((call) => call.method === "NotifyBlurAsync"))
  await delay(30)
  const preAttachmentModeResult = {
    orderedCalls: preAttachmentModeCalls
      .map((call) => call.method)
      .filter(
        (method) =>
          method === "NotifyFocusAsync" ||
          method === "NotifyBlurAsync" ||
          method === "NotifyCommittedAsync" ||
          method === "NotifyCommittedFromStreamAsync",
      ),
    commitCount: preAttachmentModeCalls.filter(
      (call) =>
        call.method === "NotifyCommittedAsync" || call.method === "NotifyCommittedFromStreamAsync",
    ).length,
    dirty: preAttachmentModeState.dirty,
    retryPending: preAttachmentModeState.commitRetryRequest !== null,
  }
  bridge.dispose(preAttachmentModeState)

  window.lexxyRegressionProbe = {
    bridge,
    blur,
    createOptions,
    createState,
    delay,
    edit,
    focus,
    waitUntil,
  }
  return {
    formSubmission,
    remount: remountResult,
    cleanRemount: cleanRemountResult,
    callbackRemount: callbackRemountResult,
    syntheticCallbackRemount: syntheticCallbackRemountResult,
    refocus: refocusResult,
    slowRemount: slowRemountResult,
    preAttachment: preAttachmentResult,
    preAttachmentMode: preAttachmentModeResult,
  }
}
