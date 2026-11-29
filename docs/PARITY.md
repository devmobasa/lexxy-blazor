# Lexxy parity matrix

The baseline is Lexxy `1.0.0` with downstream Lexical `0.50.0` and the
compatibility patches in `eng/lexxy`. “Equivalent” means the user-visible capability
is available through Blazor/.NET concepts; it doesn't require preserving a Rails
API or serialized Rails name.

| Area | Capability | State |
| --- | --- | --- |
| Core | Canonical HTML value | Implemented |
| Core | Focus, blur, change | Implemented |
| Core | Readable text | Implemented |
| Core | Bold, italic, strike, underline | Implemented by pinned Lexxy |
| Core | Headings and clear formatting | Implemented by pinned Lexxy |
| Core | Highlights and links | Implemented by pinned Lexxy |
| Core | Quotes, code, lists, divider | Implemented by pinned Lexxy |
| Core | Tables | Implemented by pinned Lexxy |
| Core | Undo and redo | Implemented |
| Core | Host insertion of text and HTML at the selection | Implemented |
| Authoring | Markdown shortcuts and paste conversion | Implemented by pinned Lexxy |
| Modes | Rich text, plain text, multiline, single line | Implemented |
| Forms | Two-way binding and blank/required validation | Implemented |
| Forms | On-blur, debounced, and explicit commits | Implemented |
| Lifecycle | Server, WebAssembly, Auto, prerender, rerender, disposal | Implemented |
| Server | Canonicalization, hydration, sanitization, trusted rendering | Implemented |
| Attachments | Picker, paste, and drag/drop | Implemented by pinned Lexxy and bridge adapter |
| Attachments | Generic same-origin HTTP upload | Implemented |
| Attachments | Progress, cancellation, errors, undo/remove | Implemented |
| Attachments | Images, files, captions, galleries | Implemented by pinned Lexxy |
| Attachments | User-authored alternative text | Implemented by pinned Lexxy and canonical content pipeline |
| Attachments | Authorized URLs | Implemented through host storage and content resolver |
| Attachments | Deferred previews | Implemented |
| Prompts | Inline, deferred, and remote-filtered text prompts | Implemented |
| Entities | Structured mentions and multiple insertions | Implemented |
| Entities | Explicit embeds and link unfurling | Implemented |
| Rendering | Server sanitizer and canonicalizer | Implemented |
| Rendering | Structured resolver and trusted content component | Implemented |
| Extensibility | Typed toolbar and local JavaScript extensions | Implemented |
| Quality | Chromium, Firefox, and WebKit across all hosts | Implemented |
| Quality | Automated accessibility and enforced strict CSP | Implemented |

Explicitly excluded compatibility surfaces: Action Text helpers, Trix
conversion, Turbo lifecycle APIs, Active Storage protocol names, and Rails SGID
as a public contract.
