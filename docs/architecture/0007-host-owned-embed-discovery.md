# 0007: Embed discovery is host-owned and explicit

Status: Accepted

`UnfurlLinkAsync` is the initial embed command. It accepts only bounded,
absolute HTTP(S) candidates without user information and delegates discovery to
an editor-scoped `ILexxyEmbedProvider`. The generic package never fetches the
candidate URL. Unsupported results and failures leave the editor unchanged;
successful discovery inserts a structured `embed` reference at the current
selection.

The provider returns only an opaque stable reference and text-only transient
presentation. Canonical storage contains no URL, title, description, thumbnail,
or provider HTML. Hydration and trusted rendering resolve the reference through
the existing authorization-aware content pipeline.

Provider implementations that access remote metadata own the full SSRF
boundary: scheme and host allowlists, DNS and IP classification, redirect
revalidation, response limits, media-type validation, timeouts, and private
network policy. Requests are canceled when superseded, when the document
identity changes, or when the editor is disposed.
