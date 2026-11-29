# Lexxy browser assets

The Blazor library ships a browser-ready JavaScript module and stylesheet. The
source identity is pinned in `upstream.json`. The build applies the patches to an
exported temporary source tree.

## Rebuild

Install Git, `tar`, the Node.js version in `.node-version`, and npm `12.0.1`.
From the repository root, install the locked tools and fetch the commit named in
`upstream.json` from the public Lexxy repository.

```sh
npm ci
git init .upstream/lexxy
git -C .upstream/lexxy fetch --depth=1 https://github.com/basecamp/lexxy.git ea8ab639e1a5032296089d08e2fe9fb2971c17ea
npm run lexxy:build
```

The script reads the pinned commit from `.upstream/lexxy` by default. Use
`npm run lexxy:build -- --upstream-path <path>` for another local repository
that contains the commit. Vite+ executes the repository-pinned Yarn Classic
release against the exported upstream
`yarn.lock` after applying the committed dependency patch, installing that exact
dependency graph with `--frozen-lockfile`. Lexxy is pinned at `1.0.0`; the
downstream Lexical version is recorded separately as `lexicalVersion` in both
metadata files and the generated provenance banners. The build rejects
installed Lexical packages that do not match that version.

The build emits exactly:

- `src/Lexxy.Blazor/wwwroot/vendor/lexxy/lexxy.js`
- `src/Lexxy.Blazor/wwwroot/vendor/lexxy/lexxy.css`

It also updates `assets.lock.json` with SHA-256 hashes and byte sizes. Verify a clean rebuild without overwriting committed assets with:

```sh
npm run lexxy:verify
```

CI fetches the exact commit from `upstream.json` into `.upstream/lexxy` and runs
`npm run lexxy:verify` with the default upstream path. Verification rebuilds the
assets, compares their hashes and sizes, and asserts that the Lexxy
provenance banner and DOMPurify license notice survived minification. Packaging
is gated on this job, while ordinary .NET builds and package consumers remain
independent of Node.js and Vite+.

Each build runs the complete upstream JavaScript unit suite, including sanitizer
isolation, attachment URL, re-inflation, and native-adapter contracts through
Vite+'s Vitest runner before Vite 8
and Rolldown produce the browser bundle. The build
configuration lives in the repository-root `vite.config.mjs`.

The JavaScript bundle includes all browser runtime dependencies, including the optional legacy Active Storage upload implementation. The stylesheet flattens Lexxy's three upstream files into one file and retains only embedded `data:` URLs.

## Maintained patch

Lexxy `1.0.0` provides its own DOMPurify instance and per-editor sanitizer
configuration, replacing the former `0001` patch. Upstream isolation tests now
guard that behavior during every asset build.

`0002-own-deferred-preview-lifecycle.patch` adapts the pinned Rails-oriented preview polling contract to explicit pending/ready JSON, same-origin credentials, bounded retry, and node-owned cancellation. It also maps the bridge's host-neutral preview response fields without persisting them.

`0003-suppress-preview-presentation-changes.patch` keeps background preview
updates out of user-edit notifications while preserving the current history.

`0004-host-owned-prompt-source.patch` lets a prompt use a bridge-owned,
per-editor source and disposes that source with the prompt. This is the narrow
hook used for cancellable .NET prompt providers; Lexxy still owns prompt UI,
selection, and insertion behavior.

Generic Blazor upload orchestration remains in `lexxy-blazor.js`; the maintained patches only cover behavior that must execute inside Lexxy's synchronous node lifecycle.

`0005-lexical-0.50-dependencies.patch` pins `lexical` and its direct packages to
0.50.0 and records the complete resulting Yarn lockfile, including transitive
Lexical packages. Consumer builds still use only the committed assets.

`0006-preserve-list-editing.patch` preserves list removal and empty-item
Backspace behavior. Quotes opt into Lexical's block-container semantics so
multi-paragraph paste stays structured; quote splitting, toolbar state, and
Enter-to-exit behavior are adapted to that boundary.

`0007-lexical-browser-contracts.patch` waits for completed reconnects in the
upstream browser helper, awaits asynchronous plain-text
paste, and explicitly expects the new trailing-line-break terminator. It does
not relax comparisons or omit tests.

`0008-preserve-history-node-identity.patch` keeps completed uploads and later
preview changes consistent across current, undo, and redo states. It preserves
saved selections and retained snapshots; its unit tests run during asset builds.
Pending upload insertion also receives an explicit history boundary in `0006`
so the first progress update cannot merge it into the preceding edit.

`0009-document-formatting.patch` retains the Blazor formatting controls and
validates imported styles. Toolbar state reads clamp transiently stale text
selection offsets without changing the editor selection.

`0010-render-block-line-height.patch` applies persisted block line spacing to
the live Lexical editor as well as exported HTML.

`0011-v1-browser-contracts.patch` keeps keyboard Undo/Redo focus on the toolbar
when Lexical restores editor focus, and updates upstream preview fixtures to
exercise the host-owned pending/ready JSON contract.

`0012-guard-decorator-editing.patch` prevents alternative-text edits and node
removal while the editor is read-only or disabled. It discards an open
alternative-text draft when editability changes and registers divider removal
controls even when attachments are disabled.

The shipped-bridge regression suite additionally checks list/quote editing,
repeated HTML import/export, upload and deferred-preview completion with populated
undo/redo stacks, retained-snapshot isolation, and independent editors. Server
content fixtures verify that the terminator survives storage, hydration, and
rendering even after its optional Lexical metadata is stripped.
