# Changelog

All notable changes to this project are documented in this file. The format is
based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

### Added

- `LexxyEditor.InsertTextAsync` inserts plain text at the current selection.
- `LexxyEditor.InsertHtmlAsync` inserts a parsed HTML fragment at the current
  selection.

### Changed

- Updated the SDK, ASP.NET Core packages, and SourceLink to stable .NET 11 releases.
- Prevented alternative-text edits in read-only editors, including drafts open
  when read-only mode changes, and restored divider removal with attachments
  disabled.
- Updated the pinned Lexxy browser assets to `1.0.0`, including maintained
  compatibility patches and the upstream browser test fixtures.
- Preserved Lexxy 1.0 user-authored attachment alternative text in canonical
  storage; resolvers must return it during editor hydration and rendering.
- Fixed completed uploads and deferred previews losing resolved state during
  undo/redo, while preserving retained history snapshots and saved selections.
- Updated the bundled Lexical engine to 0.50.0 independently of Lexxy 0.9.31,
  with a reproducible dependency lock and list/blockquote compatibility patches.
- Preserved trailing line breaks across HTML export and reopening using
  Lexical's terminating `<br>`; server storage strips only its metadata.
- Updated Lexxy from `v0.9.28` to `v0.9.31`, including DOMPurify 3.4.13 and
  upstream sanitizer isolation in place of the local sanitizer patch.
- Browser protocol v2 streams readable text and reports whether embed insertion
  was accepted. Deploy the library and its static assets together.
- Updated the pinned, patched Lexxy browser baseline from `v0.9.23` to `v0.9.28`.

### Fixed

- Preserved validated attachment URLs during editor hydration while keeping
  them out of canonical storage.
- Preserved code-block language metadata across save, reopen, and rendering.
- Streamed `ReadTextAsync` results within the UTF-8 document limit.
- Rejected pending embed insertion after an editor becomes disabled or read-only.
- Recorded and propagated public JS interop failures and kept test helpers
  outside the JS interop interface.
- Verified asset-lock identity and byte sizes alongside generated hashes.

## 0.1.0-preview.1 - 2026-07-10

### Added

- Render-mode-neutral `LexxyEditor` and `InputLexxyEditor` components for
  Interactive Server, Interactive WebAssembly, and Interactive Auto.
- Canonical HTML binding with explicit, blur, and debounced commit modes.
- Streamed document transfer, document-size enforcement, lifecycle recovery,
  editor commands, and deterministic concurrency handling.
- Structural server-side canonicalization, hydration, sanitization, and trusted
  rendering contracts.
- Generic, same-origin attachment upload transport with host-owned storage.
- Reproducible pinned Lexxy browser assets and automated browser regressions.
