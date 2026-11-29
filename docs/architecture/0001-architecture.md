# 0001: Render-mode-neutral architecture

Status: Accepted

## Context

Lexxy is a browser-native custom element backed by Lexical. Its editing model is
the same in Interactive Server and Interactive WebAssembly; only the transport
between .NET and JavaScript changes. Maintaining separate editor implementations
would introduce drift without providing host-specific value.

Lexxy owns and mutates the light DOM below `<lexxy-editor>`. Prompts, toolbars,
table tools, and attachment nodes also live in that subtree.

## Decision

The implementation is split into two source projects:

1. `Lexxy.Blazor` is a render-mode-neutral Razor Class Library. It contains the
   component API, an isolated JavaScript bridge, a pinned browser bundle, and
   global Lexxy CSS. It contains no server-only services and declares no render
   mode.
2. `Lexxy.Blazor.AspNetCore` is the home for server-side canonicalization,
   sanitization, structured reference resolution, upload endpoints, and host
   abstractions. Core-only consumers can omit it, but it is required for the
   complete persistence and attachment feature set.

Razor owns one stable, empty host element. The bridge creates and owns the
complete `<lexxy-editor>` subtree after the component becomes interactive. This
keeps Blazor's renderer and Lexxy from reconciling the same descendants.

All interop is asynchronous. Content changes send lightweight revision/dirty
notifications. Full HTML is pulled on blur, after a configured debounce, or by
an explicit commit. Large payloads use streaming in the appropriate direction.

## Initial defaults

| Setting | Value |
| --- | --- |
| Target framework | `net11.0` |
| Update mode | On blur |
| Debounce delay | 500 ms |
| Debounce maximum wait | 2 seconds |
| Stream threshold | 16 KiB UTF-8 |
| Maximum document | 1 MiB UTF-8 |
| Verified hosts | Interactive Server, Interactive WebAssembly, and Interactive Auto |
| Browser assets | Local, committed, no CDN |
| Attachments | Disabled until a same-origin endpoint is configured |

## Consequences

- Initialization occurs in `OnAfterRenderAsync`, never during prerendering.
- Multiple component instances share one module and stylesheet loader but keep
  independent editor state and callbacks.
- Initialization-only Lexxy settings recreate the browser editor when changed.
- Disposal must tolerate a disconnected Server circuit; browser cleanup cannot
  rely solely on a successful final interop call.
- Synchronous, cancelable browser hooks remain JavaScript policies. They aren't
  represented as synchronous .NET callbacks.

## Compatibility baseline

The current upstream baseline is Lexxy `1.0.0` at commit
`ea8ab639e1a5032296089d08e2fe9fb2971c17ea`. Maintained compatibility patches
are isolated under `eng/lexxy`, including the downstream Lexical `0.50.0` pin.
Every upgrade must pass both the upstream browser
suite and the focused Blazor host matrix.
