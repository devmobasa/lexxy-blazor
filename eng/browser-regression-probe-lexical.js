window.runLexxyLexicalRegressionProbe = async () => {
  const { bridge, createOptions, createState, waitUntil } = window.lexxyRegressionProbe
  const { Lexical } = await import("/_content/Lexxy.Blazor/vendor/lexxy/lexxy.js")
  const {
    $getRoot,
    $createParagraphNode,
    $createTextNode,
    DELETE_CHARACTER_COMMAND,
    HISTORY_PUSH_TAG,
  } = Lexical
  const states = []
  const originalFetch = window.fetch
  const assert = (condition, message) => {
    if (!condition) throw new Error(`Lexical compatibility: ${message}`)
  }
  const create = async (name, html, configuration = {}) => {
    const options = createOptions(`lexical-${name}`)
    options.initialValue = html
    Object.assign(options.configuration, configuration)
    const state = await createState(`lexical-${name}`, options, async (method) =>
      method.startsWith("NotifyCommitted") ? true : undefined,
    )
    states.push(state)
    await waitUntil(() => state.editor.editor.getRootElement() !== null)
    return state
  }
  const update = (state, callback, tag = HISTORY_PUSH_TAG) =>
    state.editor.editor.update(callback, { discrete: true, tag })
  const text = (state) => state.editor.editor.read(() => $getRoot().getTextContent())

  try {
    const lists = await create("lists", "<p>initial</p>")
    const listCases = [
      {
        html: "<ul><li>First</li><li><br></li><li>Last</li></ul>",
        index: 1,
        expected: '<ul><li value="1">First</li><li value="2">Last</li></ul>',
      },
      {
        html: "<blockquote><ul><li><br></li><li>Last</li></ul></blockquote>",
        index: 0,
        expected: '<blockquote><ul><li value="1">Last</li></ul></blockquote>',
      },
      {
        html: "<ul><li><br></li><li>Last</li></ul>",
        index: 0,
        expected: '<p><br></p><ul><li value="1">Last</li></ul>',
      },
    ]
    for (const { html, index, expected } of listCases) {
      lists.editor.value = html
      update(lists, () => {
        let list = $getRoot().getFirstChild()
        if (list.getType() === "quote") list = list.getFirstChild()
        list.getChildAtIndex(index).selectStart()
        lists.editor.editor.dispatchCommand(DELETE_CHARACTER_COMMAND, true)
      })
      assert(lists.editor.value === expected, `list deletion: ${lists.editor.value}`)
    }
    lists.editor.value = "<ul><li>Parent<ul><li>Child</li></ul></li></ul>"
    update(lists, () => {
      const root = $getRoot()
      const selection = root.getFirstDescendant().select(0, 0)
      const last = root.getLastDescendant()
      selection.focus.set(last.getKey(), last.getTextContentSize(), "text")
      lists.editor.contents.applyParagraphFormat()
    })
    assert(
      lists.editor.value === "<p>Parent</p><p>Child</p>",
      "list depth leaked into paragraph indentation",
    )

    const quote = await create("quote", "<blockquote><p><br></p></blockquote>")
    update(quote, () => {
      $getRoot().getFirstChild().getFirstChild().selectStart()
      quote.editor.contents.insertHtml("<p>First</p><p>Second</p>")
    })
    assert(
      quote.editor.value === "<blockquote><p>First</p><p>Second</p></blockquote>",
      "quote insertion flattened paragraphs",
    )

    const roundTrip = await create("round-trip", "<p>initial</p>")
    for (const html of [
      "<p>line<br><br></p>",
      "<p>line<br><br><br></p>",
      "<blockquote><p>line<br><br></p></blockquote>",
      '<p><mark style="color: #ff0000;">red</mark></p>',
      '<pre data-language="javascript"><code>const x = 1;</code></pre>',
      "<table><tbody><tr><td>cell</td></tr></tbody></table>",
    ]) {
      roundTrip.editor.value = html
      const exported = roundTrip.editor.value
      const originalText = text(roundTrip)
      for (let cycle = 0; cycle < 3; cycle += 1) {
        // The server fixture independently proves it strips this metadata while
        // retaining the terminator. Reopen that exact browser-side representation.
        const document = new DOMParser().parseFromString(roundTrip.editor.value, "text/html")
        document
          .querySelectorAll("[data-lexical-managed-linebreak]")
          .forEach((node) => node.removeAttribute("data-lexical-managed-linebreak"))
        roundTrip.editor.value = document.body.innerHTML
        assert(roundTrip.editor.value === exported, `HTML changed on reopen: ${html}`)
        assert(text(roundTrip) === originalText, `text changed on reopen: ${html}`)
      }
    }

    let releaseUpload
    const uploadGate = new Promise((resolve) => {
      releaseUpload = resolve
    })
    let releasePreview
    const previewGate = new Promise((resolve) => {
      releasePreview = resolve
    })
    let uploads = 0
    let previews = 0
    window.fetch = async (url, options = {}) => {
      if (!String(url).includes("/mock-lexical-history")) return originalFetch(url, options)
      let body
      if (String(url).endsWith("/token")) {
        body = { requestToken: "history-token", headerName: "RequestVerificationToken" }
      } else if (options.method === "POST") {
        uploads += 1
        await uploadGate
        body = {
          reference: "history_pdf",
          fileName: "history.pdf",
          contentType: "application/pdf",
          byteLength: 5,
          previewable: true,
          downloadUrl: "/mock-lexical-history/history_pdf",
          pendingPreview: true,
          previewStatusUrl: "/mock-lexical-history/history_pdf/status",
        }
      } else if (String(url).endsWith("/status")) {
        previews += 1
        await previewGate
        body = { state: "ready", previewUrl: "/mock-preview.svg", width: 800, height: 600 }
      } else {
        throw new Error(`Unexpected history request: ${url}`)
      }
      return new Response(JSON.stringify(body), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    }
    const history = await create("history", "<p>before</p>", {
      attachments: true,
      attachmentEndpoint: "/mock-lexical-history",
      permittedAttachmentTypes: ["application/pdf"],
    })
    const isolated = await create("history-isolation", "<p>other editor</p>")
    update(history, () => $getRoot().selectEnd())
    history.editor.contents.uploadFiles([
      new File(["hello"], "history.pdf", { type: "application/pdf" }),
    ])
    await waitUntil(() => uploads === 1)
    update(history, () =>
      $getRoot().append($createParagraphNode().append($createTextNode("after"))),
    )
    const originalState = history.editor.editor.getEditorState()
    const originalJson = JSON.stringify(originalState.toJSON())
    await bridge.undo(history)
    assert(!text(history).includes("after"), "undo did not remove the edit after upload")
    releaseUpload()
    await waitUntil(() => history.editor.value.includes("history_pdf") && previews > 0)
    assert(
      JSON.stringify(originalState.toJSON()) === originalJson,
      "upload completion mutated a retained snapshot",
    )
    await bridge.redo(history)
    assert(
      text(history).includes("after") && history.editor.value.includes("history_pdf"),
      "redo restored an unresolved upload",
    )
    const beforePreview = history.editor.editor.getEditorState()
    const beforePreviewJson = JSON.stringify(beforePreview.toJSON())
    await bridge.undo(history)
    releasePreview()
    await waitUntil(() => history.editor.value.includes("mock-preview.svg"))
    assert(
      JSON.stringify(beforePreview.toJSON()) === beforePreviewJson,
      "preview completion mutated a retained snapshot",
    )
    await bridge.redo(history)
    assert(
      text(history).includes("after") && history.editor.value.includes("mock-preview.svg"),
      "redo lost the completed preview",
    )
    await bridge.undo(history)
    await bridge.undo(history)
    assert(
      history.editor.value === "<p>before</p>",
      `undo upload left content: ${history.editor.value}`,
    )
    await bridge.redo(history)
    assert(
      history.editor.value.includes("mock-preview.svg"),
      "redo upload lost its resolved reference",
    )
    assert(!history.editor.querySelector("progress"), "redo restarted the upload")
    assert(uploads === 1, `upload restarted ${uploads} times`)
    assert(isolated.editor.value === "<p>other editor</p>", "history crossed editor instances")

    return {
      lexicalCompatibility: {
        lists: true,
        quotes: true,
        roundTrips: true,
        attachmentHistory: true,
      },
    }
  } finally {
    for (const state of states) {
      bridge.dispose(state)
      state.host.remove()
    }
    window.fetch = originalFetch
  }
}

window.runLexxyDecoratorControlsRegressionProbe = async () => {
  const { bridge, createOptions, createState, waitUntil } = window.lexxyRegressionProbe
  const states = []
  const settle = () => new Promise(requestAnimationFrame)
  const create = async (name, html, attachments = false) => {
    const options = createOptions(`decorator-${name}`)
    options.initialValue = html
    options.configuration.attachments = attachments
    options.configuration.attachmentEndpoint = attachments ? "/mock-attachments" : null
    const state = await createState(`decorator-${name}`, options, async (method) =>
      method.startsWith("NotifyCommitted") ? true : undefined,
    )
    states.push(state)
    return state
  }
  const runtime = (state, values) => bridge.updateRuntime(state, { ...state.runtime, ...values })
  const click = (button) => button.dispatchEvent(new MouseEvent("click", { bubbles: true }))
  const result = {}

  try {
    const imageHtml =
      '<lexxy-attachment sgid="description-image" content-type="image/png" ' +
      'url="/__lexxy-control-image.svg" ' +
      'filename="canoe.png" previewable="true" alt="Original description"></lexxy-attachment>'
    const image = await create("description", imageHtml, true)
    image.editor.querySelector("figure.attachment").click()
    await waitUntil(() => !image.editor.querySelector("lexxy-attachment-toolbar").hidden)
    const alt = image.editor.querySelector('button[aria-label="Alternative text"]')
    const dialog = image.editor.querySelector('dialog[aria-label="Alternative text"]')
    const input = dialog.querySelector("textarea")
    const save = dialog.querySelector(".lexxy-alternative-text-dialog__save")
    const original = image.editor.value

    runtime(image, { readOnly: true })
    click(alt)
    result.readOnlyCannotOpen = !dialog.open
    input.value = "Blocked read-only description"
    click(save)
    await settle()
    result.readOnlyCannotSave = image.editor.value === original

    runtime(image, { readOnly: false })
    image.editor.value = original
    image.editor.querySelector("figure.attachment").click()
    await waitUntil(() => !image.editor.querySelector("lexxy-attachment-toolbar").hidden)
    click(alt)
    await waitUntil(() => dialog.open)
    input.value = "Draft before read-only"
    runtime(image, { readOnly: true })
    result.readOnlyClosesOpenDialog = !dialog.open
    click(save)
    await settle()
    result.readOnlyDiscardsOpenDraft = image.editor.value === original

    runtime(image, { readOnly: false })
    image.editor.querySelector("figure.attachment").click()
    await waitUntil(() => !image.editor.querySelector("lexxy-attachment-toolbar").hidden)
    click(alt)
    await waitUntil(() => dialog.open)
    result.draftWasDiscarded = input.value === "Original description"
    input.value = "Allowed description"
    click(save)
    await waitUntil(() => image.editor.value.includes('alt="Allowed description"'))
    result.editableCanSave = !dialog.open

    const divider = await create("divider", "<p>Before</p><hr><p>After</p>")
    divider.editor.querySelector("figure.horizontal-divider").click()
    const toolbar = divider.editor.querySelector("lexxy-attachment-toolbar")
    if (toolbar) await waitUntil(() => !toolbar.hidden)
    result.defaultDividerHasRemove = Boolean(toolbar && !toolbar.hidden)
    if (toolbar) {
      const remove = toolbar.querySelector('button[aria-label="Remove"]')
      const withDivider = divider.editor.value
      runtime(divider, { readOnly: true })
      click(remove)
      await settle()
      result.readOnlyCannotRemoveDivider = divider.editor.value === withDivider
      runtime(divider, { readOnly: false })
      divider.editor.querySelector("figure.horizontal-divider").click()
      await waitUntil(() => !toolbar.hidden)
      click(remove)
      await waitUntil(() => !divider.editor.querySelector("figure.horizontal-divider"))
      result.defaultDividerCanRemove = divider.editor.value === "<p>Before</p><p>After</p>"
    }
    return { decoratorControls: result }
  } finally {
    for (const state of states) {
      bridge.dispose(state)
      state.host.remove()
    }
  }
}
