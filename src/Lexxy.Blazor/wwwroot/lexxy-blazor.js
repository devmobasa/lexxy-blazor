import {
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
} from "./lexxy-blazor-commit.js"
import { installFormattingToolbar } from "./lexxy-blazor-formatting.js"

const lexxyModuleUrl = new URL("./vendor/lexxy/lexxy.js", import.meta.url).href
const lexxyStylesheetUrl = new URL("./vendor/lexxy/lexxy.css", import.meta.url).href
const bridgeStylesheetUrl = new URL("./lexxy-blazor.css", import.meta.url).href
const stylesheetMarker = "data-lexxy-blazor-styles"
const bridgeStylesheetMarker = "data-lexxy-blazor-bridge-styles"
const textEncoder = new TextEncoder()
const initialCommitRetryDelayMilliseconds = 500
const unclaimedCreationLeaseMilliseconds = 60000
const preparedValueLeaseMilliseconds = 5 * 60 * 1000
const maximumPreparedValueCount = 16
const protocolVersion = 2

let libraryPromise
let stylesheetPromise
let nextPromptIdentity = 0
const pendingCreations = new Map()

const reservedAttributes = new Set([
  "attachments",
  "autocapitalize",
  "autofocus",
  "class",
  "data-blob-url-template",
  "data-direct-upload-url",
  "disabled",
  "headings",
  "id",
  "markdown",
  "multi-line",
  "name",
  "permitted-attachment-types",
  "placeholder",
  "readonly",
  "required",
  "rich-text",
  "tabindex",
  "toolbar",
  "value",
])

export function getProtocolVersion() {
  return protocolVersion
}

export async function create(host, options, creationToken, initialSnapshotToken) {
  if (!(host instanceof HTMLElement)) {
    throw new TypeError("Lexxy.Blazor requires a valid host element.")
  }

  const token =
    creationToken === null || creationToken === undefined
      ? Symbol("lexxy-create")
      : String(creationToken)
  let signalCancellation = () => {}
  const cancellation = new Promise((resolve) => {
    signalCancellation = resolve
  })
  const pending = {
    canceled: false,
    cancellation,
    signalCancellation,
    state: null,
    leaseTimer: null,
  }
  pendingCreations.set(token, pending)
  let completed = false

  try {
    const libraryReady = ensureLibrary()
    await Promise.race([libraryReady, pending.cancellation])
    if (pending.canceled) {
      throw new Error("Lexxy editor creation was canceled.")
    }

    await libraryReady
    const state = {
      host,
      dotNetReference: null,
      editor: null,
      configuration: null,
      runtime: null,
      listeners: [],
      revision: 0,
      valueSequence: 0,
      committedValue: "",
      committedRevision: 0,
      committedSequence: 0,
      backgroundRewrite: null,
      dirty: false,
      suppressChanges: false,
      notificationFrame: null,
      debounceTimer: null,
      maximumWaitTimer: null,
      maximumWaitRequest: null,
      maximumWaitDueAt: null,
      commitPromise: null,
      commitRequests: [],
      activeCommitRequest: null,
      activeBlurTrigger: null,
      activeRemountBlurTrigger: null,
      commitRetryRequest: null,
      sizeBlockedCommitRequest: null,
      uncertainCommitOutcome: null,
      commitRetryTimer: null,
      commitRetryDueAt: null,
      commitRetryDelayMilliseconds: initialCommitRetryDelayMilliseconds,
      focused: false,
      focusEpoch: 0,
      focusNotifications: [],
      focusNotificationPromise: null,
      preparedValues: new Map(),
      attachmentControllers: new Set(),
      extensionDisposers: [],
      attachmentToken: null,
      attachmentTokenEndpoint: null,
      formSubmissionPending: false,
      nextPreparedValueToken: 0,
      cancelPendingMount: null,
      reconfigurationSettled: null,
      disposed: false,
    }
    pending.state = state

    if (pending.canceled) {
      disposeEditorState(state)
      throw new Error("Lexxy editor creation was canceled.")
    }

    const mounted = await mountEditor(state, options, options.initialValue ?? "")
    if (!mounted || state.disposed) {
      throw new Error("Lexxy editor creation was canceled.")
    }

    if (initialSnapshotToken !== null && initialSnapshotToken !== undefined) {
      prepareValue(state, initialSnapshotToken)
    }

    pending.leaseTimer = setTimeout(
      () => expirePendingCreation(token, pending),
      unclaimedCreationLeaseMilliseconds,
    )
    completed = true
    return state
  } finally {
    if (!completed && pendingCreations.get(token) === pending) {
      clearCreationLease(pending)
      pendingCreations.delete(token)
      if (pending.state && !pending.state.disposed) {
        disposeEditorState(pending.state)
      }
    }
  }
}

export function cancelCreate(creationToken) {
  const token = String(creationToken)
  const pending = pendingCreations.get(token)
  if (pending) {
    clearCreationLease(pending)
    pendingCreations.delete(token)
    pending.canceled = true
    pending.signalCancellation()
    if (pending.state && !pending.state.disposed) {
      disposeEditorState(pending.state)
    }
  }
}

function expirePendingCreation(token, pending) {
  if (pendingCreations.get(token) !== pending) {
    return
  }

  pendingCreations.delete(token)
  pending.leaseTimer = null
  pending.canceled = true
  pending.signalCancellation()
  if (pending.state && !pending.state.disposed) {
    disposeEditorState(pending.state)
  }
}

function clearCreationLease(pending) {
  clearTimeout(pending.leaseTimer)
  pending.leaseTimer = null
}

export function claimCreate(state, creationToken) {
  const token = String(creationToken)
  const pending = pendingCreations.get(token)
  if (
    !pending ||
    pending.state !== state ||
    pending.canceled ||
    state?.disposed ||
    !state?.editor
  ) {
    return false
  }

  clearCreationLease(pending)
  pendingCreations.delete(token)
  return true
}

export function attachDotNetReference(state, dotNetReference) {
  assertState(state)

  if (!dotNetReference || typeof dotNetReference.invokeMethodAsync !== "function") {
    throw new TypeError("Lexxy.Blazor requires a valid .NET object reference.")
  }

  state.dotNetReference = dotNetReference
  scheduleChangeNotification(state)
  void completeAttachment(state)
}

async function completeAttachment(state) {
  await drainFocusNotifications(state)
  if (state.commitRetryRequest) {
    scheduleCommitRetry(state, state.commitRetryRequest, 0)
  }
}

export async function reconfigure(state, options, replacementValue, snapshotToken) {
  assertState(state)

  let settleReconfiguration = () => {}
  const reconfigurationSettled = new Promise((resolve) => {
    settleReconfiguration = resolve
  })
  state.reconfigurationSettled = reconfigurationSettled

  let remountBlur = null
  try {
    remountBlur = await reconfigureCore(state, options, replacementValue, snapshotToken)
  } finally {
    if (state.reconfigurationSettled === reconfigurationSettled) {
      state.reconfigurationSettled = null
    }
    settleReconfiguration()
  }

  if (remountBlur?.notify) {
    const remountBlurTrigger = {
      commitRequest: remountBlur.commitRequest,
      focusEpoch: remountBlur.focusEpoch,
    }
    state.activeRemountBlurTrigger = remountBlurTrigger
    setTimeout(() => {
      void notifyRemountBlurAndCommit(state, remountBlurTrigger)
    }, 0)
  }
}

async function reconfigureCore(state, options, replacementValue, snapshotToken) {
  const preserveBrowserValue = replacementValue === null || replacementValue === undefined
  const preservedMaximumWaitDueAt =
    preserveBrowserValue &&
    state.runtime.updateMode === "debounced" &&
    options.runtime.updateMode === "debounced"
      ? state.maximumWaitDueAt
      : null
  const preservedLogicalValue = preserveBrowserValue ? readEditorValue(state.editor) : null
  const preservedSequence = state.valueSequence
  const lostFocus = state.focused
  const lostFocusEpoch = state.focusEpoch
  const commitOnBlur = state.runtime.updateMode === "onBlur"
  let remountBlurRequest =
    preserveBrowserValue &&
    lostFocus &&
    commitOnBlur &&
    (state.dirty || hasPendingCommitWork(state))
      ? createCommitRequest(state, true, "onBlur")
      : null
  if (remountBlurRequest) {
    remountBlurRequest.snapshot = captureCommitSnapshot(state, remountBlurRequest)
  }
  const value = replacementValue ?? state.editor?.value ?? options.initialValue ?? ""
  unmountEditor(state)
  const mounted = await mountEditor(state, options, value, !preserveBrowserValue)

  if (!mounted || state.disposed) {
    return { notify: lostFocus, commitRequest: null, focusEpoch: lostFocusEpoch }
  }

  if (preserveBrowserValue) {
    const remountedValue = readEditorValue(state.editor)
    state.dirty =
      state.uncertainCommitOutcome !== null ||
      state.dirty ||
      remountedValue !== state.committedValue

    if (remountedValue !== preservedLogicalValue && state.valueSequence <= preservedSequence) {
      state.revision += 1
      state.valueSequence = preservedSequence + 1
    }

    if (
      !remountBlurRequest &&
      lostFocus &&
      commitOnBlur &&
      state.runtime.updateMode === "onBlur" &&
      state.dirty
    ) {
      remountBlurRequest = createCommitRequest(state, true, "onBlur")
      remountBlurRequest.snapshot = captureCommitSnapshot(state, remountBlurRequest)
    } else if (remountBlurRequest && !isCurrentCommitIdentity(state, remountBlurRequest)) {
      remountBlurRequest = createCommitRequest(state, true, "onBlur")
      remountBlurRequest.snapshot = captureCommitSnapshot(state, remountBlurRequest)
    }

    const activeBlurTrigger = state.activeBlurTrigger
    if (
      activeBlurTrigger &&
      activeBlurTrigger.commitOnBlur &&
      state.runtime.updateMode === "onBlur" &&
      state.dirty &&
      !isCurrentCommitIdentity(state, activeBlurTrigger.commitRequest)
    ) {
      activeBlurTrigger.commitRequest = createCommitRequest(state, true, "onBlur")
      activeBlurTrigger.commitRequest.snapshot = captureCommitSnapshot(
        state,
        activeBlurTrigger.commitRequest,
      )
    }

    const activeRemountBlurTrigger = state.activeRemountBlurTrigger
    if (
      activeRemountBlurTrigger &&
      state.runtime.updateMode === "onBlur" &&
      state.dirty &&
      !isCurrentCommitIdentity(state, activeRemountBlurTrigger.commitRequest)
    ) {
      activeRemountBlurTrigger.commitRequest = createCommitRequest(state, true, "onBlur")
      activeRemountBlurTrigger.commitRequest.snapshot = captureCommitSnapshot(
        state,
        activeRemountBlurTrigger.commitRequest,
      )
    }

    scheduleChangeNotification(state)

    if (state.runtime.updateMode === "debounced" && state.dirty) {
      if (preservedMaximumWaitDueAt !== null) {
        const restoredMaximumWaitDueAt = Math.min(
          preservedMaximumWaitDueAt,
          Date.now() + state.runtime.debounceMaximumWaitMilliseconds,
        )
        if (
          state.maximumWaitTimer !== null &&
          (state.maximumWaitDueAt === null || restoredMaximumWaitDueAt < state.maximumWaitDueAt)
        ) {
          clearTimeout(state.maximumWaitTimer)
          state.maximumWaitTimer = null
        }

        state.maximumWaitDueAt = restoredMaximumWaitDueAt
      }

      scheduleDebouncedCommit(state)
    }

    if (state.commitRetryRequest && state.dirty) {
      scheduleCommitRetry(state, state.commitRetryRequest)
    }

    retrySizeBlockedCommitIfAllowed(state)
  } else {
    resetCommitRetry(state)
    clearSizeBlockedCommit(state)
    state.valueSequence += 1
    state.committedSequence = state.valueSequence
    scheduleChangeNotification(state)

    if (snapshotToken !== null && snapshotToken !== undefined) {
      prepareValue(state, snapshotToken)
    }
  }

  return {
    notify: lostFocus,
    commitRequest: state.focused ? null : remountBlurRequest,
    focusEpoch: lostFocusEpoch,
  }
}

async function notifyRemountBlurAndCommit(state, blurTrigger) {
  // UpdateMode governs value commits, not focus lifecycle callbacks. Removing
  // the focused editor remains a real blur if no later focus epoch superseded it.
  if (
    state.focused ||
    state.focusEpoch !== blurTrigger.focusEpoch ||
    state.activeRemountBlurTrigger !== blurTrigger
  ) {
    if (state.activeRemountBlurTrigger === blurTrigger) {
      state.activeRemountBlurTrigger = null
    }
    return
  }

  try {
    await enqueueFocusNotification(state, "NotifyBlurAsync")
    if (
      !state.focused &&
      state.focusEpoch === blurTrigger.focusEpoch &&
      state.activeRemountBlurTrigger === blurTrigger &&
      state.runtime.updateMode === "onBlur" &&
      blurTrigger.commitRequest
    ) {
      await commitToDotNet(state, blurTrigger.commitRequest)
    }
  } finally {
    if (state.activeRemountBlurTrigger === blurTrigger) {
      state.activeRemountBlurTrigger = null
    }
  }
}

export function updateRuntime(state, runtime) {
  assertState(state)
  const preservedMaximumWaitDueAt =
    state.runtime.updateMode === "debounced" &&
    runtime.updateMode === "debounced" &&
    state.maximumWaitDueAt !== null
      ? Math.min(state.maximumWaitDueAt, Date.now() + runtime.debounceMaximumWaitMilliseconds)
      : null
  clearCommitTimers(state)
  state.runtime = runtime
  applyRuntimeState(state)
  retrySizeBlockedCommitIfAllowed(state)

  if (runtime.updateMode === "debounced" && state.dirty) {
    state.maximumWaitDueAt = preservedMaximumWaitDueAt
    scheduleDebouncedCommit(state)
  }
}

export function setValue(state, html, snapshotToken) {
  assertState(state)
  setEditorValue(state, html ?? "")

  if (snapshotToken !== null && snapshotToken !== undefined) {
    prepareValue(state, snapshotToken)
  }
}

export function setValueAndUpdateRuntime(state, html, runtime, snapshotToken) {
  assertState(state)
  setEditorValue(state, html ?? "")
  updateRuntime(state, runtime)

  if (snapshotToken !== null && snapshotToken !== undefined) {
    prepareValue(state, snapshotToken)
  }
}

export function focus(state) {
  assertState(state)

  if (!state.runtime.disabled) {
    state.editor.focus()
  }
}

export function prepareValue(state, requestedToken) {
  assertState(state)

  const token =
    requestedToken === null || requestedToken === undefined
      ? String(++state.nextPreparedValueToken)
      : String(requestedToken)

  const existing = state.preparedValues.get(token)
  if (existing) {
    return preparedValueMetadata(existing)
  }

  const isBlank = Boolean(state.editor.isBlank)
  const html = readEditorValue(state.editor)
  const bytes = textEncoder.encode(html)
  const requiresStreaming = shouldStreamValue(state.runtime, html, bytes)
  const prepared = {
    token,
    html,
    bytes,
    byteLength: bytes.byteLength,
    requiresStreaming,
    revision: state.revision,
    sequence: state.valueSequence,
    documentGeneration: state.runtime.documentGeneration,
    isBlank,
    retained: false,
    leaseTimer: null,
  }

  if (state.preparedValues.size >= maximumPreparedValueCount) {
    throw new Error(
      `Lexxy.Blazor allows at most ${maximumPreparedValueCount} pending value snapshots.`,
    )
  }
  state.preparedValues.set(token, prepared)
  prepared.leaseTimer = setTimeout(() => {
    if (!prepared.retained) {
      releasePreparedValueRecord(state, prepared)
    }
  }, preparedValueLeaseMilliseconds)

  return preparedValueMetadata(prepared)
}

function preparedValueMetadata(prepared) {
  return {
    token: prepared.token,
    byteLength: prepared.byteLength,
    requiresStreaming: prepared.requiresStreaming,
    revision: prepared.revision,
    sequence: prepared.sequence,
    documentGeneration: prepared.documentGeneration,
    isBlank: prepared.isBlank,
  }
}

export function readPreparedValue(state, token) {
  const prepared = requirePreparedValue(state, token)
  return prepared.html
}

export function readPreparedValueAsStream(state, token) {
  const prepared = requirePreparedValue(state, token)
  return new Blob([prepared.bytes], { type: "text/html;charset=utf-8" })
}

export function retainPreparedValue(state, token) {
  const prepared = requirePreparedValue(state, token)
  clearTimeout(prepared.leaseTimer)
  prepared.leaseTimer = null
  prepared.retained = true
}

export function acknowledgePreparedValue(state, token) {
  assertState(state)
  const prepared = requirePreparedValue(state, token)

  if (
    prepared.documentGeneration === state.runtime.documentGeneration &&
    prepared.sequence >= state.committedSequence
  ) {
    state.committedRevision = prepared.revision
    state.committedSequence = prepared.sequence
    state.committedValue =
      state.backgroundRewrite?.sequence === prepared.sequence &&
      state.backgroundRewrite.documentGeneration === prepared.documentGeneration
        ? state.backgroundRewrite.html
        : prepared.html
  }

  if (
    state.commitRetryRequest &&
    prepared.documentGeneration === state.commitRetryRequest.documentGeneration &&
    prepared.sequence >= state.commitRetryRequest.sequence
  ) {
    resetCommitRetry(state)
  }

  clearCommitOutcomeUncertainty(state, prepared.sequence, prepared.documentGeneration)

  state.dirty =
    state.uncertainCommitOutcome !== null ||
    state.valueSequence !== state.committedSequence ||
    readEditorValue(state.editor) !== state.committedValue
  releasePreparedValueRecord(state, prepared)
  scheduleChangeNotification(state)
}

export function releasePreparedValue(state, token) {
  const prepared = state?.preparedValues?.get(String(token))
  if (prepared) {
    releasePreparedValueRecord(state, prepared)
  }
}

export function dispose(state) {
  if (!state || state.disposed) {
    return
  }

  disposeEditorState(state)
}

export function readText(state) {
  assertState(state)
  return state.editor.toString() ?? ""
}

export function readTextForTransfer(state) {
  const bytes = textEncoder.encode(readText(state))
  if (bytes.byteLength > state.runtime.maximumDocumentBytes) {
    throw new Error("The readable editor text exceeds the configured maximum document size.")
  }
  // Blazor rejects zero-length stream references. Keep the result object for
  // both cases so an empty read needs no stream or extra interop round trip.
  return {
    stream: bytes.byteLength
      ? DotNet.createJSStreamReference(new Blob([bytes], { type: "text/plain;charset=utf-8" }))
      : null,
  }
}

export function insertEmbed(state, insertion, documentGeneration) {
  assertState(state)
  if (state.runtime.documentGeneration !== documentGeneration || !isEditable(state)) return false
  const attachment = document.createElement("lexxy-attachment")
  attachment.setAttribute("sgid", insertion.reference)
  attachment.setAttribute("content-type", "application/vnd.lexxy.embed")
  const presentation = document.createElement("span")
  presentation.setAttribute("role", "text")
  presentation.setAttribute("aria-label", insertion.accessibleText)
  presentation.textContent = insertion.presentationText
  attachment.setAttribute("content", presentation.outerHTML)
  state.editor.contents.insertHtml(attachment.outerHTML)
  return true
}

export function insertText(state, text) {
  assertState(state)
  if (!text || !isEditable(state)) {
    return
  }

  // Lexxy owns caret handling: the insertion falls back to the document end when
  // the editor state carries no selection, and the resulting Lexical update
  // dispatches `lexxy:change`, so the ordinary dirty/commit pipeline observes it.
  state.editor.contents.insertText(text)
  state.editor.focus()
}

export function insertHtml(state, html) {
  assertState(state)
  if (!html || !isEditable(state)) {
    return
  }

  // Untrusted markup enters through the same import path Lexxy uses for pasted
  // HTML and for `insertEmbed`: the fragment is parsed into a detached document,
  // converted by Lexical, filtered against this editor's permitted attachment
  // content types, and re-serialized through the per-editor DOMPurify
  // configuration whenever the value is read back out.
  state.editor.contents.insertHtml(html)
  state.editor.focus()
}

function isEditable(state) {
  // Host-driven insertion must not mutate a document the user cannot edit.
  return !state.runtime.disabled && !state.runtime.readOnly
}

export async function undo(state) {
  assertState(state)
  const lexxy = await ensureLibrary()
  state.editor.editor.dispatchCommand(lexxy.Lexical.UNDO_COMMAND, undefined)
}

export async function redo(state) {
  assertState(state)
  const lexxy = await ensureLibrary()
  state.editor.editor.dispatchCommand(lexxy.Lexical.REDO_COMMAND, undefined)
}

function configureAttachmentUpload(state) {
  const { editor, configuration } = state
  const endpoint = configuration.attachmentEndpoint
  if (!configuration.attachments || !endpoint || !editor.contents) {
    return
  }

  editor.contents.uploadFiles = (files) => {
    if (state.disposed || !editor.supportsAttachments) {
      return
    }

    const acceptedFiles = Array.from(files).filter((file) => editor.acceptsFile(file))
    const handles = editor.contents.insertPendingAttachments(acceptedFiles)
    handles.forEach((handle, index) => {
      void uploadAttachment(state, acceptedFiles[index], handle, endpoint)
    })
  }
}

async function uploadAttachment(state, file, handle, endpoint) {
  const controller = new AbortController()
  const ownerEditor = state.editor
  state.attachmentControllers.add(controller)
  handle.setUploadProgress(1)

  try {
    const antiforgery = await getAttachmentToken(state, endpoint, controller.signal)
    const form = new FormData()
    form.append("file", file, file.name)
    const response = await fetch(endpoint, {
      method: "POST",
      body: form,
      credentials: "same-origin",
      signal: controller.signal,
      headers: { [antiforgery.headerName]: antiforgery.requestToken },
    })
    if (!response.ok) {
      throw new Error(await readUploadError(response))
    }

    const uploaded = await response.json()
    if (!uploaded.reference || !/^[A-Za-z0-9_-]+$/.test(uploaded.reference)) {
      throw new Error("The attachment endpoint returned an invalid reference.")
    }

    // Disposal or a configuration remount detaches the pending handle, so the
    // stored blob could never be referenced by the document. Delete it instead
    // of leaving an orphan the host cannot associate with any content.
    if (state.disposed || state.editor !== ownerEditor) {
      await deleteUploadedAttachment(endpoint, uploaded.reference, antiforgery)
      return
    }

    handle.setUploadProgress(100)
    handle.setAttributes({
      attachable_sgid: uploaded.reference,
      signed_id: uploaded.reference,
      filename: uploaded.fileName,
      content_type: uploaded.contentType,
      byte_size: uploaded.byteLength,
      previewable: Boolean(uploaded.previewable),
      url: uploaded.downloadUrl,
      preview_url: uploaded.previewUrl,
      preview_status_url: uploaded.previewStatusUrl,
      pending_preview: Boolean(uploaded.pendingPreview),
      preview_width: uploaded.previewWidth,
      preview_height: uploaded.previewHeight,
    })
  } catch (error) {
    handle.remove()
    if (error?.name !== "AbortError" && !state.disposed) {
      const message = error?.message || "The attachment upload failed."
      await state.dotNetReference?.invokeMethodAsync(
        "NotifyErrorAsync",
        message,
        state.runtime.documentGeneration,
      )
    }
  } finally {
    state.attachmentControllers.delete(controller)
  }
}

async function getAttachmentToken(state, endpoint, signal) {
  if (state.attachmentTokenEndpoint !== endpoint) {
    state.attachmentToken = null
    state.attachmentTokenEndpoint = endpoint
  }

  if (!state.attachmentToken) {
    state.attachmentToken = (async () => {
      const response = await fetch(`${endpoint}/token`, {
        credentials: "same-origin",
        signal,
      })
      if (!response.ok) {
        throw new Error(await readUploadError(response))
      }

      return response.json()
    })()
  }

  const attachmentToken = state.attachmentToken
  try {
    return await attachmentToken
  } catch (error) {
    if (state.attachmentToken === attachmentToken) {
      state.attachmentToken = null
    }
    throw error
  }
}

async function deleteUploadedAttachment(endpoint, reference, antiforgery) {
  await fetch(`${endpoint}/${encodeURIComponent(reference)}`, {
    method: "DELETE",
    credentials: "same-origin",
    headers: { [antiforgery.headerName]: antiforgery.requestToken },
  })
}

async function readUploadError(response) {
  try {
    const problem = await response.json()
    return problem.detail || problem.title || `Attachment request failed (${response.status}).`
  } catch {
    return `Attachment request failed (${response.status}).`
  }
}

function disposeEditorState(state) {
  state.disposed = true
  unmountEditor(state)
  clearPreparedValues(state)
  resetCommitRetry(state)
  clearSizeBlockedCommit(state)
  state.activeBlurTrigger = null
  state.activeRemountBlurTrigger = null
  state.focusNotifications.length = 0
  state.dotNetReference = null
}

async function ensureLibrary() {
  libraryPromise ??= (async () => {
    await ensureStylesheet()
    const lexxy = await import(lexxyModuleUrl)

    // Lexxy defers custom-element registration to the next task specifically so
    // global configuration can be supplied synchronously after module evaluation.
    lexxy.configure({
      global: {
        attachmentTagName: "lexxy-attachment",
        attachmentContentTypeNamespace: "lexxy",
      },
    })

    await customElements.whenDefined("lexxy-editor")
    return lexxy
  })()

  return libraryPromise
}

function ensureStylesheet() {
  stylesheetPromise ??= Promise.all([
    loadStylesheet(lexxyStylesheetUrl, stylesheetMarker),
    loadStylesheet(bridgeStylesheetUrl, bridgeStylesheetMarker),
  ])

  return stylesheetPromise
}

function loadStylesheet(url, marker) {
  return new Promise((resolve, reject) => {
    let link = document.head.querySelector(`link[${marker}]`)

    if (link?.sheet) {
      resolve()
      return
    }

    const isNewLink = !link

    if (isNewLink) {
      link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = url
      link.setAttribute(marker, "")
    }

    link.addEventListener("load", () => resolve(), { once: true })
    link.addEventListener(
      "error",
      () => reject(new Error(`Unable to load the Lexxy stylesheet: ${url}`)),
      { once: true },
    )

    if (isNewLink) {
      document.head.append(link)
    }
  })
}

async function mountEditor(state, options, initialValue, initializeBaseline = true) {
  if (state.configuration?.attachmentEndpoint !== options.configuration.attachmentEndpoint) {
    state.attachmentToken = null
    state.attachmentTokenEndpoint = options.configuration.attachmentEndpoint ?? null
  }

  state.configuration = options.configuration
  state.runtime = options.runtime

  const extensions = await loadEditorExtensions(options.configuration.extensions)

  const editor = document.createElement("lexxy-editor")
  state.editor = editor
  configureEditorElement(editor, options.configuration, initialValue)
  configurePrompts(state, editor, options.configuration.prompts)

  let settleInitialization
  const initialized = new Promise((resolve) => {
    settleInitialization = resolve
  })
  const handleInitialized = () => settleInitialization(true)
  const cancelInitialization = () => settleInitialization(false)
  state.cancelPendingMount = cancelInitialization
  editor.addEventListener("lexxy:initialize", handleInitialized, { once: true })

  registerListener(state, editor, "lexxy:change", () => handleEditorChanged(state))
  registerListener(state, editor, "lexxy:background-change", () => {
    const html = readEditorValue(editor)
    state.backgroundRewrite = {
      sequence: state.valueSequence,
      documentGeneration: state.runtime.documentGeneration,
      html,
    }
    if (state.committedSequence === state.valueSequence && state.uncertainCommitOutcome === null) {
      state.committedValue = html
      state.dirty = false
    }
  })
  registerListener(state, editor, "lexxy:focus", () => handleEditorFocused(state))
  registerListener(state, editor, "lexxy:blur", () => {
    void handleEditorBlurred(state)
  })

  state.host.replaceChildren(editor)
  configureFormSynchronization(state)
  const didInitialize = await initialized
  editor.removeEventListener("lexxy:initialize", handleInitialized)

  if (state.cancelPendingMount === cancelInitialization) {
    state.cancelPendingMount = null
  }

  if (!didInitialize || state.disposed || state.editor !== editor) {
    editor.remove()
    return false
  }

  state.extensionDisposers.push(
    installFormattingToolbar(editor, options.configuration.toolbarGroups, await ensureLibrary()),
  )
  configureTypedToolbar(editor, options.configuration.toolbarGroups)
  initializeEditorExtensions(state, editor, extensions)

  configureAttachmentUpload(state)

  if (initializeBaseline) {
    state.committedValue = readEditorValue(editor)
    state.committedRevision = state.revision
    state.committedSequence = state.valueSequence
    state.dirty = false
    state.uncertainCommitOutcome = null
  }
  applyRuntimeState(state)
  return true
}

async function loadEditorExtensions(definitions) {
  return Promise.all(
    (definitions ?? []).map(async (definition) => {
      const url = new URL(definition.modulePath, document.baseURI)
      if (url.origin !== location.origin || !url.pathname.startsWith("/")) {
        throw new Error("Lexxy JavaScript extensions must use same-origin module URLs.")
      }

      const module = await import(url.href)
      if (module.lexxyExtensionProtocolVersion !== definition.protocolVersion) {
        throw new Error(
          `Lexxy extension '${definition.modulePath}' uses an incompatible protocol version.`,
        )
      }

      const factory = module[definition.factoryExport]
      if (typeof factory !== "function") {
        throw new Error(
          `Lexxy extension factory '${definition.factoryExport}' was not exported by '${definition.modulePath}'.`,
        )
      }

      return { definition, factory }
    }),
  )
}

function initializeEditorExtensions(state, editor, extensions) {
  for (const { definition, factory } of extensions) {
    const registered = []
    const registerCleanup = (cleanup) => {
      if (typeof cleanup !== "function") {
        throw new TypeError("Lexxy extension cleanup registrations must be functions.")
      }
      registered.push(cleanup)
    }
    let result
    try {
      result = factory({
        protocolVersion: 1,
        editorElement: editor,
        lexicalEditor: editor.editor,
        toolbarElement: editor.toolbarElement,
        options: Object.freeze({ ...definition.options }),
        registerCleanup,
      })
      if (result && typeof result.then === "function") {
        throw new TypeError("Lexxy extension factories must initialize synchronously.")
      }
    } catch (error) {
      for (const cleanup of registered.reverse()) safelyDisposeExtension(cleanup)
      throw error
    }

    if (typeof result === "function") registered.push(result)
    else if (result?.dispose && typeof result.dispose === "function") {
      registered.push(() => result.dispose())
    }
    if (registered.length === 0) {
      throw new TypeError("Lexxy extension factories must register or return cleanup.")
    }
    state.extensionDisposers.push(...registered)
  }
}

function configureTypedToolbar(editor, groups) {
  if (!groups) return
  const toolbar = editor.toolbarElement
  const overflow = toolbar.querySelector(":scope > .lexxy-editor__toolbar-overflow")
  const controls = new Map()
  for (const control of toolbar.querySelectorAll(":scope > [name], :scope > * > [name]")) {
    const owner = control.parentElement === toolbar ? control : control.parentElement
    controls.set(control.getAttribute("name"), owner)
  }

  const selected = new Set(groups.flatMap((group) => group.items.map((item) => item.command)))
  for (const [command, control] of controls) {
    if (!selected.has(command)) control.remove()
  }

  for (const group of groups) {
    for (const [index, item] of group.items.entries()) {
      const control = controls.get(item.command)
      if (!control?.isConnected) continue
      const labelled = control.matches(`[name="${item.command}"]`)
        ? control
        : control.querySelector(`[name="${item.command}"]`)
      if (item.label) {
        labelled.setAttribute("title", item.label)
        labelled.setAttribute("aria-label", item.label)
      }
      control.classList.toggle("lexxy-editor__toolbar-group-end", index === group.items.length - 1)
      toolbar.insertBefore(control, overflow)
    }
  }
  toolbar.requestOverflowRefresh()
}

function safelyDisposeExtension(cleanup) {
  try {
    cleanup()
  } catch {
    // Disposal is best effort during remount, navigation, and circuit loss.
  }
}

function configureEditorElement(editor, configuration, initialValue) {
  if (configuration.editorId) {
    editor.id = configuration.editorId
  }

  if (configuration.editorClass) {
    editor.className = configuration.editorClass
  }

  setOptionalAttribute(editor, "placeholder", configuration.placeholder)
  setOptionalAttribute(editor, "name", configuration.name)
  setOptionalAttribute(editor, "autocapitalize", configuration.autoCapitalize)

  if (configuration.tabIndex !== null && configuration.tabIndex !== undefined) {
    editor.setAttribute("tabindex", String(configuration.tabIndex))
  }

  toggleAttribute(editor, "autofocus", configuration.autoFocus)
  toggleAttribute(editor, "required", configuration.required)

  setConfigurationAttribute(editor, "rich-text", configuration.richText)
  setConfigurationAttribute(editor, "markdown", configuration.markdown)
  setConfigurationAttribute(editor, "multi-line", configuration.multiLine)
  setConfigurationAttribute(editor, "toolbar", configuration.toolbar)
  const structuredAttachmentTypes = (configuration.prompts ?? [])
    .filter((prompt) => prompt.insertionMode === "structured")
    .flatMap((prompt) => prompt.structuredKinds.map((kind) => `application/vnd.lexxy.${kind}`))
  if (configuration.embeds) structuredAttachmentTypes.push("application/vnd.lexxy.embed")
  const supportsStructuredInsertions = structuredAttachmentTypes.length > 0
  setConfigurationAttribute(
    editor,
    "attachments",
    configuration.attachments || supportsStructuredInsertions,
  )

  if (configuration.attachmentEndpoint) {
    editor.setAttribute("data-blob-url-template", `${configuration.attachmentEndpoint}/:signed_id`)
  }

  const permittedAttachmentTypes = configuration.attachments
    ? configuration.permittedAttachmentTypes
      ? Array.from(
          new Set([...configuration.permittedAttachmentTypes, ...structuredAttachmentTypes]),
        )
      : null
    : Array.from(new Set(structuredAttachmentTypes))
  if (permittedAttachmentTypes) {
    setConfigurationAttribute(editor, "permitted-attachment-types", permittedAttachmentTypes)
  }

  for (const [name, value] of Object.entries(configuration.attributes ?? {})) {
    if (isSafeAdditionalAttribute(name)) {
      setOptionalAttribute(editor, name, value)
    }
  }

  editor.setAttribute("value", initialValue ?? "")
}

function configurePrompts(state, editor, prompts) {
  for (const definition of prompts ?? []) {
    const prompt = document.createElement("lexxy-prompt")
    prompt.setAttribute("name", definition.key)
    prompt.setAttribute("trigger", definition.trigger)
    prompt.setAttribute("empty-results", definition.emptyText)
    prompt.toggleAttribute("supports-space-in-searches", definition.supportsSpacesInSearch)
    prompt.toggleAttribute("insert-editable-text", definition.insertionMode === "text")
    if (definition.insertionMode === "structured") {
      prompt.lexxyPromptContentTypes = definition.structuredKinds.map(
        (kind) => `application/vnd.lexxy.${kind}`,
      )
    }
    if (definition.onlyAt) {
      prompt.setAttribute("only-at", definition.onlyAt)
    }

    if (definition.sourceMode === "inline") {
      for (const item of definition.items) {
        prompt.append(createPromptItemElement(item))
      }
    } else {
      prompt.lexxyPromptSource = createHostPromptSource(state, definition)
    }

    editor.append(prompt)
  }
}

function createPromptItemElement(item) {
  const promptItem = document.createElement("lexxy-prompt-item")
  promptItem.setAttribute("data-key", item.key)
  promptItem.setAttribute("search", item.searchText)
  const menu = document.createElement("template")
  menu.setAttribute("type", "menu")
  menu.content.append(document.createTextNode(item.label))
  const insertions =
    item.structuredInsertions.length > 0
      ? item.structuredInsertions.map(createStructuredInsertionTemplate)
      : [createTextInsertionTemplate(item.insertionText)]
  promptItem.append(menu, ...insertions)
  return promptItem
}

function createTextInsertionTemplate(text) {
  const template = document.createElement("template")
  template.setAttribute("type", "editor")
  template.content.append(document.createTextNode(text))
  return template
}

function createStructuredInsertionTemplate(insertion) {
  const template = document.createElement("template")
  template.setAttribute("type", "editor")
  template.setAttribute("content-type", `application/vnd.lexxy.${insertion.kind}`)
  template.setAttribute("sgid", insertion.reference)
  const presentation = document.createElement("span")
  presentation.setAttribute("role", "text")
  presentation.setAttribute("aria-label", insertion.accessibleText)
  presentation.textContent = insertion.presentationText
  template.content.append(presentation)
  return template
}

function createHostPromptSource(state, definition) {
  const sourceInstance = `prompt-source-${++nextPromptIdentity}`
  let requestSequence = 0
  let deferredItems = null
  let disposed = false
  let promptItemByListItem = new WeakMap()

  return {
    async buildListItems(filter = "") {
      if (disposed) {
        return []
      }

      if (
        filter.length > 256 ||
        (definition.sourceMode === "remote" && filter.length < definition.minimumQueryLength)
      ) {
        const sequence = ++requestSequence
        await state.dotNetReference?.invokeMethodAsync(
          "CancelPromptQuery",
          definition.key,
          sourceInstance,
          sequence,
        )
        return []
      }

      let items
      if (definition.sourceMode === "deferred" && deferredItems) {
        items = deferredItems.filter((item) =>
          item.searchText.toLocaleLowerCase().includes(filter.toLocaleLowerCase()),
        )
      } else {
        const sequence = ++requestSequence
        if (definition.sourceMode === "remote") {
          await new Promise((resolve) => setTimeout(resolve, 200))
          if (disposed || sequence !== requestSequence) return []
        }
        try {
          items =
            (await state.dotNetReference?.invokeMethodAsync(
              "QueryPromptAsync",
              definition.key,
              definition.sourceMode === "remote" ? filter : "",
              sourceInstance,
              sequence,
              state.runtime.documentGeneration,
            )) ?? []
        } catch (error) {
          if (!disposed && sequence === requestSequence) {
            await state.dotNetReference?.invokeMethodAsync(
              "NotifyErrorAsync",
              error?.message || `Prompt '${definition.key}' failed to load.`,
              state.runtime.documentGeneration,
            )
          }
          return []
        }

        if (disposed || sequence !== requestSequence) return []
        items = items.slice(0, definition.maximumResults)
        if (definition.sourceMode === "deferred") {
          deferredItems = items
          items = items.filter((item) =>
            item.searchText.toLocaleLowerCase().includes(filter.toLocaleLowerCase()),
          )
        }
      }

      promptItemByListItem = new WeakMap()
      return items.map((item) => {
        const promptItem = createPromptItemElement(item)
        const listItem = document.createElement("li")
        listItem.id = `lexxy-prompt-${++nextPromptIdentity}`
        listItem.className = "lexxy-prompt-menu__item"
        listItem.setAttribute("role", "option")
        listItem.textContent = item.label
        promptItemByListItem.set(listItem, promptItem)
        return listItem
      })
    },
    promptItemFor(listItem) {
      return promptItemByListItem.get(listItem)
    },
    dispose() {
      disposed = true
      const sequence = ++requestSequence
      deferredItems = null
      state.dotNetReference
        ?.invokeMethodAsync("CancelPromptQuery", definition.key, sourceInstance, sequence)
        .catch(() => {})
    },
  }
}

function unmountEditor(state) {
  state.editor?.dispatchEvent(new CustomEvent("lexxy:dispose-previews"))

  // In-flight uploads must not outlive the editor instance that inserted their
  // pending handles; a late completion is deleted by the owner check instead.
  for (const controller of state.attachmentControllers) {
    controller.abort()
  }

  state.attachmentControllers.clear()
  for (const dispose of state.extensionDisposers.splice(0).reverse()) {
    safelyDisposeExtension(dispose)
  }
  clearCommitTimers(state)
  pauseCommitRetryTimer(state)
  state.cancelPendingMount?.()
  state.cancelPendingMount = null
  state.focused = false

  if (state.notificationFrame !== null) {
    cancelAnimationFrame(state.notificationFrame)
    state.notificationFrame = null
  }

  for (const [target, name, listener, options] of state.listeners.splice(0)) {
    target.removeEventListener(name, listener, options)
  }

  state.editor?.remove()
  state.editor = null
}

function registerListener(state, target, name, listener, options) {
  target.addEventListener(name, listener, options)
  state.listeners.push([target, name, listener, options])
}

function setConfigurationAttribute(element, name, value) {
  element.setAttribute(name, JSON.stringify(value))
}

function readEditorValue(editor) {
  return editor?.isBlank ? "" : (editor?.value ?? "")
}

function setOptionalAttribute(element, name, value) {
  if (value !== null && value !== undefined) {
    element.setAttribute(name, String(value))
  }
}

function toggleAttribute(element, name, enabled) {
  element.toggleAttribute(name, Boolean(enabled))
}

function isSafeAdditionalAttribute(name) {
  const normalized = name.toLowerCase()

  if (reservedAttributes.has(normalized) || normalized.startsWith("on") || normalized === "style") {
    return false
  }

  return (
    normalized.startsWith("aria-") ||
    normalized.startsWith("data-") ||
    ["dir", "lang", "role", "spellcheck", "title"].includes(normalized)
  )
}

function assertState(state) {
  if (!state || state.disposed || !state.editor) {
    throw new Error("The Lexxy editor is not available.")
  }
}
