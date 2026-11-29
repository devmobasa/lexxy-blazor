# Lexxy.Blazor context

## Product language

- **Canonical HTML** — the normalized HTML fragment exposed by the editor and
  accepted for persistence after server validation. Visually blank content is
  represented by `string.Empty`.
- **Browser document** — one logical editing session identified by
  `DocumentKey`. Replacing the key intentionally replaces browser state.
- **Document generation** — the monotonically increasing identity used to
  reject callbacks from an older browser document.
- **Revision** — the browser edit counter used for user-facing change state.
- **Browser sequence** — the ordering identity for value snapshots and commits.
  It prevents an older asynchronous result from becoming authoritative.
- **Prepared snapshot** — an immutable browser value captured for one transfer.
  It may be read inline or streamed and must be acknowledged or released.
- **Canonical correction** — a normalized value produced during browser
  synchronization and delivered to the parent binding exactly once.
- **Commit application** — the serialized .NET operation that applies a browser
  snapshot, invokes binding callbacks, and records success or retry state.
- **Configuration remount** — intentional recreation of the Lexxy custom element
  when a connection-time setting changes while preserving the logical document
  when possible.

## Invariants

- Razor owns the empty host; JavaScript owns every Lexxy descendant.
- The same editor implementation serves Interactive Server and WebAssembly.
- Full HTML crosses the interop seam only on a configured commit or explicit
  synchronization, never on every keystroke.
- Newer document generations and browser sequences always win.
- Raw editor HTML is untrusted until the ASP.NET Core content pipeline accepts
  it for storage or rendering.
