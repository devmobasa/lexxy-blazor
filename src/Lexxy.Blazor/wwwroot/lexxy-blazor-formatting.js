// Optional typed controls. Content preservation lives in the maintained Lexxy
// extension so pasted/reopened documents also work without these toolbar items.
const commandNames = new Set([
  "alignment", "indent", "outdent", "font-size", "font-family", "line-height", "subscript", "superscript",
])

const selects = {
  alignment: ["Alignment", [["left", "Left"], ["center", "Center"], ["right", "Right"], ["justify", "Justify"]]],
  "font-size": ["Font size", [["0.75em", "Small"], ["", "Normal"], ["1.5em", "Large"], ["2.5em", "Huge"]]],
  "font-family": ["Font family", [["", "Sans Serif"], ["serif", "Serif"], ["monospace", "Monospace"]]],
  "line-height": ["Line spacing", [["", "Normal spacing"], ...["0.25", "0.35", "0.5", "0.75", "1", "1.15", "1.5", "2", "2.5", "3"].map(value => [value, value])]],
}

const buttons = {
  indent: ["Indent", "→|"],
  outdent: ["Outdent", "|←"],
  subscript: ["Subscript", "x₂"],
  superscript: ["Superscript", "x²"],
}

export function installFormattingToolbar(editorElement, groups, library) {
  const requested = new Set((groups ?? []).flatMap(group => group.items.map(item => item.command)).filter(name => commandNames.has(name)))
  const toolbar = editorElement.toolbarElement
  if (!toolbar || !requested.size) return () => {}
  const { Lexical, documentFormatting } = library
  const { $getSelection, $getNodeByKey, $isRangeSelection, $setSelection, FORMAT_ELEMENT_COMMAND, FORMAT_TEXT_COMMAND, HISTORY_PUSH_TAG, SELECTION_CHANGE_COMMAND, COMMAND_PRIORITY_LOW } = Lexical
  const editor = editorElement.editor
  const controls = new Map()
  const disposers = []
  const elements = []
  let savedSelection = null

  const listen = (element, type, callback) => {
    element.addEventListener(type, callback)
    disposers.push(() => element.removeEventListener(type, callback))
  }
  const rememberSelection = () => {
    editor.read(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) savedSelection = selection.clone()
    })
  }
  const restoreSelection = () => {
    if (!savedSelection || !$getNodeByKey(savedSelection.anchor.key) || !$getNodeByKey(savedSelection.focus.key)) return false
    $setSelection(savedSelection.clone())
    return true
  }
  const apply = (name, value) => {
    if (!editor.isEditable() || controls.get(name)?.disabled) return
    editor.update(() => {
      if (!restoreSelection()) return
      if (name === "alignment") editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, value)
      else if (name === "font-size" || name === "font-family") editor.dispatchCommand(documentFormatting.SET_TEXT_STYLE, { property: name, value })
      else if (name === "line-height") editor.dispatchCommand(documentFormatting.SET_LINE_HEIGHT, value)
      else if (name === "indent" || name === "outdent") editor.dispatchCommand(documentFormatting.CHANGE_INDENT, name === "indent" ? 1 : -1)
      else editor.dispatchCommand(FORMAT_TEXT_COMMAND, name)
    }, { discrete: true, tag: HISTORY_PUSH_TAG })
    editorElement.focus()
  }

  for (const name of requested) {
    const control = document.createElement(selects[name] ? "select" : "button")
    const [label, contents] = selects[name] ?? buttons[name]
    control.name = name
    control.title = label
    control.setAttribute("aria-label", label)
    control.className = "lexxy-editor__toolbar-button lexxy-blazor-format-control"
    let element = control
    if (selects[name]) {
      const field = document.createElement("label")
      field.className = "lexxy-editor__toolbar-button lexxy-blazor-format-field"
      field.title = label
      const caption = document.createElement("span")
      caption.className = "lexxy-blazor-format-label"
      caption.textContent = label
      control.classList.remove("lexxy-editor__toolbar-button")
      field.append(caption, control)
      element = field
      for (const [value, label] of contents) control.add(new Option(label, value))
      const mixed = new Option("Mixed", "mixed")
      mixed.disabled = true
      mixed.hidden = true
      control.add(mixed)
      listen(control, "pointerdown", rememberSelection)
      listen(control, "focus", rememberSelection)
      listen(control, "change", () => apply(name, control.value))
    } else {
      control.type = "button"
      control.textContent = contents
      if (name === "subscript" || name === "superscript") control.setAttribute("aria-pressed", "false")
      listen(control, "pointerdown", event => {
        rememberSelection()
        event.preventDefault()
      })
      listen(control, "click", () => apply(name))
    }
    controls.set(name, control)
    elements.push(element)
    toolbar.append(element)
  }

  const refresh = () => {
    editor.read(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection)) savedSelection = selection.clone()
      const state = documentFormatting.readState()
      const editable = editor.isEditable() && state.available
      for (const [name, control] of controls) {
        control.disabled = !editable || name === "indent" && !state.canIndent || name === "outdent" && !state.canOutdent
        if (selects[name]) {
          let value = state[({ "font-size": "fontSize", "font-family": "fontFamily", "line-height": "lineHeight" })[name] ?? name] ?? ""
          if (name === "font-size" && value === "1em" || name === "font-family" && value === "sans-serif") value = ""
          if (name === "alignment" && value === "start") value = "left"
          // An unknown imported value is never misrepresented as the default.
          control.value = Array.from(control.options).some(option => option.value === value) ? value : "mixed"
        } else if (name === "subscript" || name === "superscript") {
          control.setAttribute("aria-pressed", String(!!state[name]))
          control.classList.toggle("lexxy-editor__toolbar-button--active", !!state[name])
        }
      }
    })
  }
  disposers.push(editor.registerUpdateListener(refresh), editor.registerEditableListener(refresh))
  disposers.push(editor.registerCommand(SELECTION_CHANGE_COMMAND, () => {
    // Refresh after the selection's update commits, not from a stale read snapshot.
    Lexical.$onUpdate(refresh)
    return false
  }, COMMAND_PRIORITY_LOW))
  refresh()
  return () => {
    for (const dispose of disposers.reverse()) dispose()
    for (const element of elements) element.remove()
    savedSelection = null
  }
}
