const textEncoder = new TextEncoder()
const initialCommitRetryDelayMilliseconds = 500
const maximumCommitRetryDelayMilliseconds = 5000

function registerListener(state, target, name, listener, options) {
  target.addEventListener(name, listener, options)
  state.listeners.push([target, name, listener, options])
}

function readEditorValue(editor) {
  return editor?.isBlank ? "" : (editor?.value ?? "")
}

function assertState(state) {
  if (!state || state.disposed || !state.editor) {
    throw new Error("The Lexxy editor is not available.")
  }
}

function applyRuntimeState(state) {
  const { editor, runtime, configuration } = state
  const disabled = Boolean(runtime.disabled)
  const readOnly = Boolean(runtime.readOnly)
  const editable = !disabled && !readOnly
  const content = editor.editorContentElement ?? editor.querySelector(".lexxy-editor__content")

  editor.toggleAttribute("disabled", disabled)
  editor.toggleAttribute("readonly", readOnly)
  editor.setAttribute("aria-disabled", String(disabled))
  editor.classList.toggle("lexxy-editor--disabled", disabled)
  editor.classList.toggle("lexxy-editor--readonly", readOnly)
  editor.inert = disabled

  if (editor.editor?.setEditable) {
    editor.editor.setEditable(editable)
  }

  if (content) {
    content.setAttribute("aria-label", runtime.accessibleLabel)
    content.setAttribute("contenteditable", String(editable))
    content.setAttribute("aria-readonly", String(readOnly))
    content.setAttribute("aria-disabled", String(disabled))

    if (disabled) {
      content.setAttribute("tabindex", "-1")
    } else {
      content.setAttribute("tabindex", String(configuration.tabIndex ?? 0))
    }
  }

  const toolbar = editor.toolbarElement
  if (toolbar) {
    toolbar.inert = disabled || readOnly
    toolbar.setAttribute("aria-disabled", String(disabled || readOnly))
  }
}

function handleEditorChanged(state) {
  if (state.disposed || state.suppressChanges) {
    return
  }

  state.revision += 1
  state.valueSequence += 1
  if (
    state.sizeBlockedCommitRequest &&
    !isCurrentCommitIdentity(state, state.sizeBlockedCommitRequest)
  ) {
    clearSizeBlockedCommit(state)
  }
  state.dirty =
    hasPendingCommitWork(state) ||
    state.commitRetryRequest !== null ||
    state.uncertainCommitOutcome !== null ||
    readEditorValue(state.editor) !== state.committedValue
  scheduleChangeNotification(state)

  if (state.runtime.updateMode === "debounced") {
    scheduleDebouncedCommit(state)
  }
}

function configureFormSynchronization(state) {
  const form = state.editor.closest("form")
  if (!form) {
    return
  }

  registerListener(
    state,
    form,
    "submit",
    (event) => {
      handleFormSubmitted(state, form, event)
    },
    { capture: true },
  )
}

function handleFormSubmitted(state, form, event) {
  if (state.disposed || !state.dirty) {
    return
  }

  event.preventDefault()
  event.stopImmediatePropagation()

  if (state.formSubmissionPending) {
    return
  }

  state.formSubmissionPending = true
  const submitter = event.submitter
  void commitToDotNet(state, createCommitRequest(state)).then(
    () => {
      state.formSubmissionPending = false
      if (state.disposed || state.dirty || !form.isConnected) {
        return
      }

      if (!submitter) {
        form.requestSubmit()
      } else if (submitter.form === form && submitter.isConnected) {
        form.requestSubmit(submitter)
      }
    },
    () => {
      state.formSubmissionPending = false
    },
  )
}

function handleEditorFocused(state) {
  state.focused = true
  state.focusEpoch += 1
  void enqueueFocusNotification(state, "NotifyFocusAsync")
}

async function handleEditorBlurred(state) {
  const blurTrigger = {
    wasDirty: state.dirty,
    commitOnBlur: state.runtime.updateMode === "onBlur",
    commitRequest: createCommitRequest(state, true, "onBlur"),
  }
  state.activeBlurTrigger = blurTrigger
  state.focused = false
  try {
    await enqueueFocusNotification(state, "NotifyBlurAsync")

    if (state.reconfigurationSettled) {
      await state.reconfigurationSettled
    }

    if (
      state.disposed ||
      state.focused ||
      state.activeBlurTrigger !== blurTrigger ||
      !isCurrentCommitIdentity(state, blurTrigger.commitRequest)
    ) {
      return
    }

    if (
      blurTrigger.commitOnBlur &&
      state.runtime.updateMode === "onBlur" &&
      (blurTrigger.wasDirty || state.dirty || hasPendingCommitWork(state))
    ) {
      await commitToDotNet(state, blurTrigger.commitRequest)
    }
  } finally {
    if (state.activeBlurTrigger === blurTrigger) {
      state.activeBlurTrigger = null
    }
  }
}

function scheduleDebouncedCommit(state) {
  const commitRequest = createCommitRequest(state, false, "debounced")
  clearTimeout(state.debounceTimer)
  const debounceTimer = setTimeout(() => {
    if (state.debounceTimer !== debounceTimer) {
      return
    }

    state.debounceTimer = null
    void commitToDotNet(state, commitRequest)
  }, state.runtime.debounceDelayMilliseconds)
  state.debounceTimer = debounceTimer

  // Keep the original maximum-wait deadline, but bind it to the most recent
  // edit that actually passed through the debounced scheduler.
  state.maximumWaitRequest = commitRequest
  if (state.maximumWaitTimer === null) {
    state.maximumWaitDueAt ??= Date.now() + state.runtime.debounceMaximumWaitMilliseconds
    const maximumWaitDelay = Math.max(0, state.maximumWaitDueAt - Date.now())
    const maximumWaitTimer = setTimeout(() => {
      if (state.maximumWaitTimer !== maximumWaitTimer) {
        return
      }

      state.maximumWaitTimer = null
      const maximumWaitRequest = state.maximumWaitRequest
      state.maximumWaitRequest = null
      state.maximumWaitDueAt = null
      void commitToDotNet(state, maximumWaitRequest)
    }, maximumWaitDelay)
    state.maximumWaitTimer = maximumWaitTimer
  }
}

async function commitToDotNet(state, requestedCommit) {
  if (state.disposed || !requestedCommit) {
    return
  }

  if (!isCurrentCommitIdentity(state, requestedCommit)) {
    resetCommitRetry(state, requestedCommit)
    clearSizeBlockedCommit(state, requestedCommit)
    return
  }

  if (!isCommitSchedulingAllowed(state, requestedCommit)) {
    resetCommitRetry(state, requestedCommit)
    return
  }

  if (!state.dirty && !hasPendingCommitWork(state)) {
    resetCommitRetry(state, requestedCommit)
    return
  }

  let commitRequest = requestedCommit
  if (sameCommitRequest(state.sizeBlockedCommitRequest, commitRequest)) {
    commitRequest = state.sizeBlockedCommitRequest
    if (commitRequest.snapshot.bytes.byteLength > state.runtime.maximumDocumentBytes) {
      return state.commitPromise
    }

    clearSizeBlockedCommit(state, commitRequest)
  } else if (
    state.sizeBlockedCommitRequest &&
    !isCurrentCommitIdentity(state, state.sizeBlockedCommitRequest)
  ) {
    clearSizeBlockedCommit(state)
  }

  if (sameCommitRequest(state.commitRetryRequest, commitRequest)) {
    // Preserve the immutable snapshot captured by the failed attempt.
    commitRequest = state.commitRetryRequest
    if (state.commitRetryTimer !== null || state.commitRetryDueAt !== null) {
      return state.commitPromise
    }
  } else if (
    state.commitRetryRequest &&
    !isRetryableCommitRequest(state, state.commitRetryRequest)
  ) {
    resetCommitRetry(state)
  }

  if (!state.dotNetReference) {
    clearCommitTimers(state)
    scheduleCommitRetry(state, commitRequest)
    return
  }

  if (
    sameCommitRequest(state.activeCommitRequest, commitRequest) ||
    state.commitRequests.some((request) => sameCommitRequest(request, commitRequest))
  ) {
    return state.commitPromise
  }

  state.commitRequests.push(commitRequest)

  if (state.commitPromise) {
    return state.commitPromise
  }

  state.commitPromise = runCommitDrain(state)
  return state.commitPromise
}

async function runCommitDrain(state) {
  try {
    await drainCommitRequests(state)
  } finally {
    state.commitPromise = null

    // A request can be queued in the microtask between the drain observing an
    // empty queue and this continuation. Make sure it cannot be stranded.
    if (!state.disposed && state.dotNetReference && state.commitRequests.length > 0) {
      state.commitPromise = runCommitDrain(state)
    }
  }
}

async function drainCommitRequests(state) {
  while (!state.disposed && state.commitRequests.length > 0) {
    await waitForReconfiguration(state)
    if (state.disposed || !state.editor) {
      return
    }

    const commitRequest = state.commitRequests.shift()
    if (
      !isCurrentCommitIdentity(state, commitRequest) ||
      !isCommitSchedulingAllowed(state, commitRequest)
    ) {
      resetCommitRetry(state, commitRequest)
      continue
    }

    if (!state.dirty) {
      resetCommitRetry(state, commitRequest)
      continue
    }

    state.activeCommitRequest = commitRequest
    clearCommitTimers(state)

    const snapshot = (commitRequest.snapshot ??= captureCommitSnapshot(state, commitRequest))
    const { revision, sequence, documentGeneration, isBlank, html, bytes } = snapshot

    if (bytes.byteLength > state.runtime.maximumDocumentBytes) {
      resetCommitRetry(state, commitRequest)
      state.sizeBlockedCommitRequest = commitRequest
      await invokeDotNet(
        state,
        "NotifyDocumentTooLargeAsync",
        bytes.byteLength,
        state.runtime.maximumDocumentBytes,
        documentGeneration,
      )
      await waitForReconfiguration(state)
      state.activeCommitRequest = null
      retrySizeBlockedCommitIfAllowed(state)
      continue
    }

    let committed = false
    commitRequest.deliveryAttempted = true
    if (shouldStreamValue(state.runtime, html, bytes)) {
      const streamReference = DotNet.createJSStreamReference(
        new Blob([bytes], { type: "text/html;charset=utf-8" }),
      )
      try {
        committed = await invokeDotNet(
          state,
          "NotifyCommittedFromStreamAsync",
          streamReference,
          revision,
          isBlank,
          sequence,
          documentGeneration,
        )
      } finally {
        DotNet.disposeJSObjectReference(streamReference)
      }
    } else {
      committed = await invokeDotNet(
        state,
        "NotifyCommittedAsync",
        html,
        revision,
        isBlank,
        sequence,
        documentGeneration,
      )
    }

    await waitForReconfiguration(state)

    if (state.disposed || !state.editor) {
      state.activeCommitRequest = null
      return
    }

    if (committed === true && sequence >= state.committedSequence) {
      state.committedRevision = revision
      state.committedSequence = sequence
      state.committedValue =
        state.backgroundRewrite?.sequence === sequence &&
        state.backgroundRewrite.documentGeneration === documentGeneration
          ? state.backgroundRewrite.html
          : html
    }

    if (committed === true) {
      clearSizeBlockedCommit(state, commitRequest)
      clearCommitOutcomeUncertainty(state, sequence, documentGeneration)
    } else {
      markCommitOutcomeUncertain(state, commitRequest)
    }

    state.dirty =
      state.uncertainCommitOutcome !== null ||
      state.valueSequence !== state.committedSequence ||
      readEditorValue(state.editor) !== state.committedValue

    if (committed === true || !state.dirty) {
      resetCommitRetry(state, commitRequest)
    } else {
      scheduleCommitRetry(state, commitRequest)
    }

    scheduleChangeNotification(state)
    state.activeCommitRequest = null
  }
}

function createCommitRequest(state, requiresUnfocused = false, requiredUpdateMode = null) {
  return {
    sequence: state.valueSequence,
    documentGeneration: state.runtime.documentGeneration,
    requiresUnfocused,
    requiredUpdateMode,
    deliveryAttempted: false,
    snapshot: null,
  }
}

function captureCommitSnapshot(state, commitRequest) {
  const html = readEditorValue(state.editor)
  return {
    revision: state.revision,
    sequence: commitRequest.sequence,
    documentGeneration: commitRequest.documentGeneration,
    isBlank: Boolean(state.editor.isBlank),
    html,
    bytes: textEncoder.encode(html),
  }
}

function sameCommitRequest(left, right) {
  return Boolean(
    left &&
    right &&
    left.sequence === right.sequence &&
    left.documentGeneration === right.documentGeneration &&
    left.requiresUnfocused === right.requiresUnfocused &&
    left.requiredUpdateMode === right.requiredUpdateMode,
  )
}

function isCurrentCommitIdentity(state, commitRequest) {
  return Boolean(
    commitRequest &&
    !state.disposed &&
    state.editor &&
    state.valueSequence === commitRequest.sequence &&
    state.runtime.documentGeneration === commitRequest.documentGeneration &&
    (!commitRequest.requiresUnfocused || !state.focused),
  )
}

function isRetryableCommitRequest(state, commitRequest) {
  return (
    state.dirty &&
    isCurrentCommitIdentity(state, commitRequest) &&
    isCommitSchedulingAllowed(state, commitRequest)
  )
}

function isCommitSchedulingAllowed(state, commitRequest) {
  return Boolean(
    commitRequest &&
    (commitRequest.deliveryAttempted ||
      commitRequest.requiredUpdateMode === null ||
      commitRequest.requiredUpdateMode === state.runtime.updateMode),
  )
}

function hasPendingCommitWork(state) {
  return Boolean(state.activeCommitRequest || state.commitRequests.length > 0)
}

async function waitForReconfiguration(state) {
  while (state.reconfigurationSettled) {
    await state.reconfigurationSettled
  }
}

function markCommitOutcomeUncertain(state, commitRequest) {
  if (
    state.runtime.documentGeneration !== commitRequest.documentGeneration ||
    commitRequest.sequence < state.committedSequence
  ) {
    return
  }

  if (
    !state.uncertainCommitOutcome ||
    state.uncertainCommitOutcome.documentGeneration !== commitRequest.documentGeneration ||
    commitRequest.sequence >= state.uncertainCommitOutcome.sequence
  ) {
    state.uncertainCommitOutcome = {
      sequence: commitRequest.sequence,
      documentGeneration: commitRequest.documentGeneration,
    }
  }
}

function clearCommitOutcomeUncertainty(state, sequence, documentGeneration) {
  const uncertain = state.uncertainCommitOutcome
  if (
    uncertain &&
    uncertain.documentGeneration === documentGeneration &&
    sequence >= uncertain.sequence
  ) {
    state.uncertainCommitOutcome = null
  }
}

function setEditorValue(state, html) {
  clearCommitTimers(state)
  resetCommitRetry(state)
  clearSizeBlockedCommit(state)
  state.uncertainCommitOutcome = null
  state.suppressChanges = true
  try {
    state.editor.value = html
    state.valueSequence += 1
    state.committedValue = readEditorValue(state.editor)
    state.committedRevision = state.revision
    state.committedSequence = state.valueSequence
    state.dirty = false
  } finally {
    state.suppressChanges = false
  }

  scheduleChangeNotification(state)
}

function scheduleChangeNotification(state) {
  if (state.disposed || state.notificationFrame !== null) {
    return
  }

  state.notificationFrame = requestAnimationFrame(() => {
    state.notificationFrame = null
    void invokeDotNet(
      state,
      "NotifyChangedAsync",
      state.revision,
      state.dirty,
      Boolean(state.editor?.isBlank),
      Boolean(state.editor?.canUndo),
      Boolean(state.editor?.canRedo),
      state.valueSequence,
      state.runtime.documentGeneration,
    )
  })
}

function shouldStreamValue(runtime, html, bytes) {
  if (bytes.byteLength >= runtime.streamThresholdBytes) {
    return true
  }

  // Interactive Server serializes JS interop arguments as JSON inside a
  // SignalR JSON message. Bound the framed representation as well as the raw
  // UTF-8 document so escaping can't push an inline transfer over the hub limit.
  const framedHtml = JSON.stringify(JSON.stringify(html))
  return textEncoder.encode(framedHtml).byteLength >= runtime.streamThresholdBytes
}

function scheduleCommitRetry(state, commitRequest, delayOverride) {
  if (!isRetryableCommitRequest(state, commitRequest)) {
    resetCommitRetry(state, commitRequest)
    return
  }

  if (state.commitRetryRequest && !sameCommitRequest(state.commitRetryRequest, commitRequest)) {
    resetCommitRetry(state)
  }

  state.commitRetryRequest ??= commitRequest
  if (!state.dotNetReference) {
    return
  }

  if (state.commitRetryTimer !== null) {
    return
  }

  const hadScheduledDeadline = state.commitRetryDueAt !== null
  const delay = hadScheduledDeadline
    ? Math.max(0, state.commitRetryDueAt - Date.now())
    : (delayOverride ?? state.commitRetryDelayMilliseconds)
  state.commitRetryDueAt ??= Date.now() + delay
  const commitRetryTimer = setTimeout(() => {
    if (state.commitRetryTimer !== commitRetryTimer) {
      return
    }

    state.commitRetryTimer = null
    state.commitRetryDueAt = null
    if (
      sameCommitRequest(state.commitRetryRequest, commitRequest) &&
      isRetryableCommitRequest(state, commitRequest)
    ) {
      void commitToDotNet(state, commitRequest)
    } else {
      resetCommitRetry(state, commitRequest)
    }
  }, delay)
  state.commitRetryTimer = commitRetryTimer

  if (!hadScheduledDeadline && (delayOverride === null || delayOverride === undefined)) {
    state.commitRetryDelayMilliseconds = Math.min(
      state.commitRetryDelayMilliseconds * 2,
      maximumCommitRetryDelayMilliseconds,
    )
  }
}

function clearCommitRetryTimer(state) {
  clearTimeout(state.commitRetryTimer)
  state.commitRetryTimer = null
  state.commitRetryDueAt = null
}

function pauseCommitRetryTimer(state) {
  clearTimeout(state.commitRetryTimer)
  state.commitRetryTimer = null
}

function resetCommitRetry(state, commitRequest) {
  if (commitRequest && !sameCommitRequest(state.commitRetryRequest, commitRequest)) {
    return
  }

  clearCommitRetryTimer(state)
  state.commitRetryRequest = null
  state.commitRetryDelayMilliseconds = initialCommitRetryDelayMilliseconds
}

function retrySizeBlockedCommitIfAllowed(state) {
  const commitRequest = state.sizeBlockedCommitRequest
  if (!commitRequest) {
    return
  }

  if (!isCurrentCommitIdentity(state, commitRequest)) {
    clearSizeBlockedCommit(state)
    return
  }

  if (
    !commitRequest.snapshot ||
    commitRequest.snapshot.bytes.byteLength > state.runtime.maximumDocumentBytes
  ) {
    return
  }

  if (sameCommitRequest(state.activeCommitRequest, commitRequest)) {
    if (!state.commitRequests.some((request) => sameCommitRequest(request, commitRequest))) {
      state.commitRequests.push(commitRequest)
    }
    clearSizeBlockedCommit(state, commitRequest)
    return
  }

  clearSizeBlockedCommit(state, commitRequest)
  void commitToDotNet(state, commitRequest)
}

function clearSizeBlockedCommit(state, commitRequest) {
  if (commitRequest && !sameCommitRequest(state.sizeBlockedCommitRequest, commitRequest)) {
    return
  }

  state.sizeBlockedCommitRequest = null
}

async function invokeDotNet(state, method, ...args) {
  if (state.disposed || !state.dotNetReference) {
    return false
  }

  try {
    return await state.dotNetReference.invokeMethodAsync(method, ...args)
  } catch {
    // Interactive Server can temporarily lose its circuit while the browser
    // editor remains usable. Retain dirty state and allow a later retry.
    return false
  }
}

function enqueueFocusNotification(state, method) {
  if (state.disposed) {
    return Promise.resolve()
  }

  state.focusNotifications.push(method)
  return drainFocusNotifications(state)
}

function drainFocusNotifications(state) {
  if (state.disposed || !state.dotNetReference) {
    return Promise.resolve()
  }

  if (state.focusNotificationPromise) {
    return state.focusNotificationPromise
  }

  const notificationDrain = (async () => {
    while (!state.disposed && state.dotNetReference && state.focusNotifications.length > 0) {
      const method = state.focusNotifications.shift()
      await invokeDotNet(state, method)
    }
  })()
  const notificationPromise = notificationDrain.finally(() => {
    if (state.focusNotificationPromise === notificationPromise) {
      state.focusNotificationPromise = null
    }

    if (!state.disposed && state.dotNetReference && state.focusNotifications.length > 0) {
      void drainFocusNotifications(state)
    }
  })
  state.focusNotificationPromise = notificationPromise
  return notificationPromise
}

function requirePreparedValue(state, token) {
  assertState(state)

  const prepared = state.preparedValues.get(String(token))
  if (!prepared) {
    throw new Error(`The Lexxy value snapshot '${String(token)}' is not available.`)
  }

  return prepared
}

function releasePreparedValueRecord(state, prepared) {
  if (!prepared || state.preparedValues.get(prepared.token) !== prepared) {
    return
  }

  clearTimeout(prepared.leaseTimer)
  prepared.leaseTimer = null
  state.preparedValues.delete(prepared.token)
}

function clearPreparedValues(state) {
  for (const prepared of state.preparedValues.values()) {
    clearTimeout(prepared.leaseTimer)
    prepared.leaseTimer = null
  }

  state.preparedValues.clear()
}

function clearCommitTimers(state) {
  clearTimeout(state.debounceTimer)
  clearTimeout(state.maximumWaitTimer)
  state.debounceTimer = null
  state.maximumWaitTimer = null
  state.maximumWaitRequest = null
  state.maximumWaitDueAt = null
}

export {
  applyRuntimeState,
  clearCommitOutcomeUncertainty,
  clearCommitTimers,
  clearPreparedValues,
  clearSizeBlockedCommit,
  commitToDotNet,
  configureFormSynchronization,
  createCommitRequest,
  captureCommitSnapshot,
  drainFocusNotifications,
  enqueueFocusNotification,
  handleEditorBlurred,
  handleEditorChanged,
  handleEditorFocused,
  hasPendingCommitWork,
  isCurrentCommitIdentity,
  pauseCommitRetryTimer,
  releasePreparedValueRecord,
  requirePreparedValue,
  resetCommitRetry,
  retrySizeBlockedCommitIfAllowed,
  scheduleChangeNotification,
  scheduleCommitRetry,
  scheduleDebouncedCommit,
  setEditorValue,
  shouldStreamValue,
}
