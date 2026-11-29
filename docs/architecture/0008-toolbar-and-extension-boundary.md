# 0008: Typed toolbar and local extension boundary

Status: Accepted

`ToolbarConfiguration` selects, labels, groups, and orders controls from the
pinned Lexxy baseline. Commands are a closed enum because they are a package
compatibility contract. Unknown, duplicate, and attachment-incompatible items
fail before interop. The existing `Toolbar` Boolean remains the compatibility
path and still takes precedence when false.

`JavaScriptExtensions` is the narrow escape hatch for synchronous Lexical
behavior. Each descriptor names a root-relative same-origin ES module, an
exported factory, protocol version 1, and bounded string options. Function
source, inline scripts, globals, raw markup, remote modules, and synchronous
.NET callbacks are not accepted.

Modules load before editor creation. Factories run synchronously once the owned
editor is initialized and receive only that editor element, its Lexical editor,
toolbar, frozen options, and a cleanup registrar. Registered cleanup runs in
reverse order on remount and disposal; failures cannot prevent remaining
cleanup. Structural toolbar or extension changes are initialization-only and
therefore use the existing dirty-safe remount path.
