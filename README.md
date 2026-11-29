# Lexxy.Blazor

`Lexxy.Blazor` is a render-mode-neutral Blazor integration for the
[Lexxy](https://github.com/basecamp/lexxy) rich-text HTML editor.

The supported hosts are Interactive Server, Interactive WebAssembly, and
Interactive Auto.
Use a `ProjectReference` from your application or build the preview NuGet
packages locally.

## Features

- Rich-text and plain-text editing with a locally served browser bundle
- Canonical HTML binding with on-blur, debounced, or explicit updates
- Blazor form validation, editor commands, and a configurable toolbar
- Text and structured prompts, ordered mentions, and host-provided embeds
- ASP.NET Core sanitization, trusted rendering, and attachment transport

Treat editor HTML as untrusted. On the server, pass it to
`ILexxyContentPipeline.CanonicalizeAsync` before persisting the returned
canonical HTML. The pipeline authorizes structured references during
canonicalization. To render the stored content, pass the canonical HTML to
`ILexxyContentPipeline.RenderAsync`, then pass the returned `TrustedLexxyHtml`
to `LexxyTrustedContent`.

## Repository layout

| Path | Purpose |
| --- | --- |
| `src/Lexxy.Blazor` | Razor component, JavaScript bridge, and local browser assets |
| `src/Lexxy.Blazor.AspNetCore` | Trusted content pipeline, host resolver contract, rendering boundary, and server options |
| `samples/Lexxy.Blazor.Samples.Server` | Interactive Server sample |
| `samples/Lexxy.Blazor.Samples.WebAssembly` | Interactive WebAssembly sample |
| `samples/Lexxy.Blazor.Samples.Auto` | Interactive Auto sample |
| `tests/Lexxy.Blazor.Tests` | Content, transport, component, and concurrency tests |
| `eng/lexxy` | Reproducible upstream asset build and compatibility patches |
| `docs/architecture` | Stable architectural and persistence decisions |

## Build and run

Install the stable .NET 11 SDK selected by `global.json` (11.0.100 or a
compatible patch). From the repository root, run the following commands.

```sh
dotnet restore Lexxy.Blazor.slnx
dotnet build Lexxy.Blazor.slnx --no-restore
dotnet test Lexxy.Blazor.slnx --no-restore --no-build
```

Start one sample at a time and open `http://127.0.0.1:5280/`.

```sh
# Interactive Server
dotnet run --project samples/Lexxy.Blazor.Samples.Server --no-build --urls http://127.0.0.1:5280

# Interactive WebAssembly
dotnet run --project samples/Lexxy.Blazor.Samples.WebAssembly/Lexxy.Blazor.Samples.WebAssembly --no-build --urls http://127.0.0.1:5280

# Interactive Auto
dotnet run --project samples/Lexxy.Blazor.Samples.Auto --no-build --urls http://127.0.0.1:5280
```

The samples and libraries use the bundled browser assets. Node.js is needed
only for browser regressions and rebuilding those assets.

## Local NuGet packages

Build both preview packages with their symbols.

```sh
dotnet pack src/Lexxy.Blazor/Lexxy.Blazor.csproj --configuration Release
dotnet pack src/Lexxy.Blazor.AspNetCore/Lexxy.Blazor.AspNetCore.csproj --configuration Release
```

Package consumers need `Lexxy.Blazor` for the editor component. Add
`Lexxy.Blazor.AspNetCore` when the host also needs trusted content processing or
the attachment transport.

## Browser regressions

The headless regression runner exercises HTML binding, form validation, large
document transfers, editor lifecycle, and other behavior through the shipped
JavaScript bridge. Use the Node.js version in `.node-version` and npm `12.0.1`.
Run these commands from the repository root with a sample running at the address
above. On Ubuntu, use `npx playwright install --with-deps chromium` to install
the browser with its system dependencies.

```sh
npm ci
npx playwright install chromium
npm run test:browser
```

Set `LEXXY_BROWSER_TEST_URL` for a different address or install a different
Playwright browser and select it with `LEXXY_BROWSER_ENGINE` (`chromium`,
`firefox`, or `webkit`). `BROWSER_EXECUTABLE` can select an installed browser
executable. CI runs the harness across all three engines and all three hosts.

Browser CI also enables the enforced sample CSP and runs axe-core WCAG A/AA
rules. See [Accessibility and CSP baseline](docs/ACCESSIBILITY-AND-CSP.md) for
the keyboard matrix, policy, necessary narrow exceptions, and manual release
checks.

## Forms and commands

Use `InputLexxyEditor` inside an `EditForm` when the editor must participate in
modified-field tracking and validation. Use `LexxyEditor` directly for standalone
binding. Both expose `FocusAsync`, `FlushAsync`, `ReadTextAsync`, `UndoAsync`, and
`RedoAsync`.

## Prompts

Set `Prompts` to immutable `LexxyPromptDefinition` values. Inline definitions
carry `LexxyPromptItem` values directly; deferred and remote definitions also
require an editor-scoped `ILexxyPromptProvider`. Prompt labels and insertion text
are treated as text, provider results are bounded, and superseded remote queries
are canceled so stale results cannot replace a newer filter.

For mentions or other host entities, set `InsertionMode` to `Structured` and
provide one or more ordered `LexxyStructuredInsertion` values per item. Kinds
are host-defined lowercase identifiers and references remain opaque. Duplicate
references are preserved. The browser uses text-only transient presentation;
the server pipeline authorizes every reference and persists only the canonical
v1 structured-reference shape.

Provider-backed structured prompts must also declare their complete allowed
kind set in `StructuredKinds`. This enables the matching Lexxy node types before
the first query and rejects provider results containing an undeclared kind.

For explicit link unfurling, provide an editor-scoped `ILexxyEmbedProvider` and
call `UnfurlLinkAsync` with the selected HTTP(S) URL. Discovery succeeds before
the browser selection is changed, so unsupported links remain untouched. The
provider owns any remote metadata access and its SSRF policy; Lexxy.Blazor never
fetches arbitrary candidate URLs.

Use `ToolbarConfiguration` for typed ordering, grouping, and labels over the
pinned toolbar command set. The existing `Toolbar` Boolean remains supported.
For synchronous Lexical extensions, `JavaScriptExtensions` accepts only local
same-origin ES module paths, versioned exported factories, and bounded string
options. Each factory is editor-scoped and must register or return cleanup.

## Attachments

Register an `ILexxyAttachmentStore` and an authorization-aware
`ILexxyReferenceAuthorizer`, call `AddLexxyBlazor`, and map the secured transport
with `app.MapLexxyBlazor()`. Enable the editor with
`Attachments="true" AttachmentEndpoint="/_lexxy/attachments"`. The default
endpoint applies authentication, antiforgery, size, filename, extension, and MIME gates;
the storage adapter must still inspect file contents, enforce tenant access, and
expire uploads that are never attached to a persisted canonical document.

For deferred previews, also register an `ILexxyAttachmentPreviewStore` and
return a `LexxyAttachmentPreview` from `LexxyStoredAttachment.Preview`. The
secured status and content routes are derived from the opaque reference and
current `PathBase`. A host resolver can resume a pending preview after reopening
content by hydrating `pending-preview="true"` and the same-origin
`preview-status-url`; canonicalization strips both attributes.

## Upstream baseline

The bundled browser assets use Lexxy `1.0.0` at commit
`ea8ab639e1a5032296089d08e2fe9fb2971c17ea` and Lexical `0.50.0`. The asset
build guide describes how to fetch the pinned public source, apply the
compatibility patches, and verify the bundle. [Asset build guide](eng/lexxy/README.md)

See the [feature matrix](docs/PARITY.md), [architecture](docs/architecture/0001-architecture.md),
[content contract](docs/architecture/0002-content-contract.md), and [contributor glossary](CONTEXT.md).

## License

Lexxy.Blazor is MIT licensed. See the [license](LICENSE) and
[third-party notices](THIRD-PARTY-NOTICES.md).
