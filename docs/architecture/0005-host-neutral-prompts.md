# 0005: Prompts use structured per-editor sources

Status: Accepted

## Decision

Prompts are initialization configuration represented by immutable
`LexxyPromptDefinition` and `LexxyPromptItem` values. Inline prompts carry their
items directly. Deferred and remote prompts call one editor-scoped
`ILexxyPromptProvider`; superseded provider requests are canceled and late
results are ignored by request sequence and document generation.

Menu and insertion content are text-only in this contract. The bridge creates
the JavaScript-owned `<lexxy-prompt>` subtree with DOM APIs and never accepts raw
HTML, functions, or global callbacks. Provider results are bounded and validated
again before crossing the interop boundary.

Prompt selection inserts editable text in this capability. Structured entity
insertions build on the same item contract in the next capability without
changing prompt loading or accessibility behavior.

## Consequences

- Prompt results and caches are isolated per editor instance.
- Changing prompt definitions is initialization-only and remounts through the
  existing dirty-content preservation path.
- Expected cancellation is silent; provider failures remain recoverable and are
  reported through `OnError`.
- Lexxy continues to own focus, keyboard navigation, listbox semantics, and IME
  behavior inside the editor.
