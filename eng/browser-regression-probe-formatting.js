window.runLexxyFormattingRegressionProbe = async () => {
  const { bridge, createOptions, createState, waitUntil } = window.lexxyRegressionProbe
  const { Lexical } = await import("/_content/Lexxy.Blazor/vendor/lexxy/lexxy.js")
  const { $getRoot, $getSelection, HISTORY_PUSH_TAG, UNDO_COMMAND, REDO_COMMAND } = Lexical
  const states = []
  const assert = (condition, message) => {
    if (!condition) throw new Error(`Document formatting: ${message}`)
  }
  const create = async (name, html) => {
    const options = createOptions(`formatting-${name}`)
    options.initialValue = html
    options.configuration.toolbarGroups = [{ items: ["bold", "format", "alignment", "indent", "outdent", "font-size", "font-family", "line-height", "subscript", "superscript", "undo", "redo"].map(command => ({ command })) }]
    const state = await createState(`formatting-${name}`, options, async method => method.startsWith("NotifyCommitted") ? true : undefined)
    states.push(state)
    await waitUntil(() => state.editor.editor.getRootElement() !== null)
    return state
  }
  const update = (state, callback) => state.editor.editor.update(callback, { discrete: true, tag: HISTORY_PUSH_TAG })
  const select = (state, start = 0, end = undefined) => update(state, () => {
    const first = $getRoot().getFirstDescendant()
    first.select(start, end ?? first.getTextContentSize())
  })
  const control = (state, name) => state.editor.toolbarElement.querySelector(`[name="${name}"]`)
  const apply = (state, name, value) => {
    const button = control(state, name)
    assert(button && !button.disabled, `${name} should be enabled`)
    button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true }))
    if (button.tagName === "SELECT") {
      button.value = value
      button.dispatchEvent(new Event("change", { bubbles: true }))
    } else button.click()
  }
  const parse = state => new DOMParser().parseFromString(state.editor.value, "text/html").body
  const repeatRoundTrip = state => {
    const expected = state.editor.value
    for (let cycle = 0; cycle < 3; cycle++) {
      state.editor.value = state.editor.value
      assert(state.editor.value === expected, `unstable reopen: ${expected} => ${state.editor.value}`)
    }
  }

  try {
    const spacing = await create("live-spacing", "<p>First line<br>Second line</p>")
    const renderedBlock = () => [...spacing.editor.editor.getRootElement().querySelectorAll("p, h2, blockquote, li")]
      .find(block => !block.querySelector("p, h2, blockquote, li"))
    const assertRenderedSpacing = (multiple) => {
      const style = getComputedStyle(renderedBlock())
      assert(Math.abs(parseFloat(style.lineHeight) - parseFloat(style.fontSize) * multiple) < 0.1,
        `live line spacing should be ${multiple}, got ${style.lineHeight}: ${renderedBlock().outerHTML}`)
    }
    select(spacing)
    apply(spacing, "line-height", "1")
    assertRenderedSpacing(1)
    const singleHeight = renderedBlock().getBoundingClientRect().height
    apply(spacing, "line-height", "3")
    assertRenderedSpacing(3)
    assert(renderedBlock().getBoundingClientRect().height > singleHeight * 2, "line spacing did not change visible block height")
    update(spacing, () => spacing.editor.editor.dispatchCommand(UNDO_COMMAND))
    await waitUntil(() => renderedBlock().style.lineHeight === "1")
    assertRenderedSpacing(1)
    update(spacing, () => spacing.editor.editor.dispatchCommand(REDO_COMMAND))
    await waitUntil(() => renderedBlock().style.lineHeight === "3")
    assertRenderedSpacing(3)
    apply(spacing, "line-height", "")
    assert(!renderedBlock().style.lineHeight, "normal spacing did not clear the live style")

    for (const html of ['<p style="line-height:2">Imported paragraph</p>', '<h2 style="line-height:2">Imported heading</h2>',
      '<blockquote style="line-height:2">Imported quote</blockquote>', '<ul><li style="line-height:2">Imported item</li></ul>']) {
      spacing.editor.value = html
      assertRenderedSpacing(2)
      select(spacing)
      apply(spacing, "line-height", "1.5")
      assertRenderedSpacing(1.5)
      repeatRoundTrip(spacing)
      assertRenderedSpacing(1.5)
    }

    const state = await create("all", "<p>First paragraph</p><p>Second paragraph</p>")
    const other = await create("isolated", "<p>Other editor</p>")
    for (const [name, label] of Object.entries({ alignment: "Alignment", "font-size": "Font size", "font-family": "Font family", "line-height": "Line spacing" })) {
      const dropdown = control(state, name)
      assert(dropdown.labels.length === 1, `${name} needs an associated visible label`)
      assert(dropdown.labels[0].querySelector(".lexxy-blazor-format-label")?.textContent === label, `${name} label is missing`)
      assert(dropdown.title === label, `${name} tooltip is missing`)
    }
    select(state)
    apply(state, "alignment", "center")
    assert(parse(state).children[0].style.textAlign === "center", "alignment was lost")
    assert(!parse(state).children[1].style.textAlign, "alignment leaked to another paragraph")
    apply(state, "line-height", "1.5")
    assert(parse(state).children[0].style.lineHeight === "1.5", "line spacing was lost")
    apply(state, "indent")
    assert(parse(state).children[0].style.paddingInlineStart === "3em", `paragraph indent: ${state.editor.value}`)
    repeatRoundTrip(state)
    select(state)
    apply(state, "outdent")
    assert(!parse(state).children[0].style.paddingInlineStart, "outdent failed")

    select(state, 0, 5)
    apply(state, "font-size", "1.5em")
    apply(state, "font-family", "serif")
    apply(state, "superscript")
    assert(parse(state).querySelector("sup")?.textContent === "First", `superscript: ${state.editor.value}`)
    assert(parse(state).querySelector('[style*="font-size"]')?.textContent === "First", `font size escaped selection: ${state.editor.value}`)
    assert(parse(state).querySelector('[style*="font-family"]')?.textContent === "First", "font family escaped selection")
    const formatted = state.editor.value
    update(state, () => state.editor.editor.dispatchCommand(UNDO_COMMAND))
    await waitUntil(() => !parse(state).querySelector("sup"))
    update(state, () => state.editor.editor.dispatchCommand(REDO_COMMAND))
    await waitUntil(() => state.editor.value === formatted)
    repeatRoundTrip(state)
    assert(other.editor.value === "<p>Other editor</p>", "formatting leaked to another editor")

    // Collapsed text styling applies to subsequently inserted text and persists.
    state.editor.value = "<p>Before </p>"
    select(state, 7, 7)
    apply(state, "font-size", "0.75em")
    apply(state, "subscript")
    update(state, () => $getSelection().insertText("after"))
    assert(parse(state).querySelector("sub")?.textContent === "after", "collapsed script formatting did not affect typing")
    repeatRoundTrip(state)

    state.editor.value = "<ul><li>Parent</li><li>Child</li></ul>"
    update(state, () => $getRoot().getFirstChild().getLastChild().selectStart())
    apply(state, "indent")
    assert(parse(state).querySelector("ul ul li")?.textContent === "Child", `list nesting: ${state.editor.value}`)
    repeatRoundTrip(state)
    update(state, () => $getRoot().getLastDescendant().selectStart())
    apply(state, "outdent")
    assert(!parse(state).querySelector("ul ul"), "list outdent left nested list")

    state.editor.value = '<p style="text-align:right; line-height:2; padding-inline-start:6em"><span style="font-size:2.5em; font-family:monospace"><strong>Bold</strong> <sup>2</sup></span></p>'
    assert(parse(state).querySelector("sup")?.textContent === "2", "import lost superscript")
    repeatRoundTrip(state)
    update(state, () => $getRoot().select(0, $getRoot().getChildrenSize()))
    update(state, () => state.editor.contents.clearFormatting())
    assert(!parse(state).querySelector("sup,sub,[style],strong,b"), `clear formatting retained styles: ${state.editor.value}`)

    select(state)
    state.editor.editor.setEditable(false)
    assert([...state.editor.toolbarElement.querySelectorAll(".lexxy-blazor-format-control")].every(button => button.disabled), "read-only controls stayed enabled")
    const before = state.editor.value
    control(state, "indent").click()
    assert(state.editor.value === before, "read-only toolbar changed content")
    state.editor.editor.setEditable(true)

    return { documentFormatting: true }
  } finally {
    for (const state of states) {
      await bridge.dispose(state)
      state.host.remove()
    }
  }
}
