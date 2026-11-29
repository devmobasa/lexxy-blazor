# 0002: Canonical HTML and structured references

Status: Accepted

## Canonical value

The public editor value is a versioned HTML fragment. Markdown is accepted only
as an authoring input through shortcuts and paste conversion; it isn't a storage
or export format.

Visually blank Lexxy HTML, including `<p><br></p>` and whitespace-only content,
is normalized to `string.Empty` at the .NET boundary. This gives ordinary model
validation the expected blank semantics.

## Trust boundary

Client-side DOMPurify is a usability defense, not a persistence security
boundary. All incoming HTML, reference tokens, URLs, MIME types, filenames, and
presentation snapshots are untrusted.

Before persistence or rendering, the ASP.NET Core pipeline must:

1. Enforce the configured UTF-8 size limit.
2. Parse HTML structurally.
3. Apply the versioned element, attribute, style, and URI allowlist.
4. Validate and authorize every structured reference in the current tenant and
   user context.
5. Remove transient editor/upload fields and expiring URLs.
6. Produce canonical storage HTML or trusted resolved rendering HTML.

Raw editor HTML must never be passed directly to `MarkupString`.

## Structured reference shape

The public schema uses neutral terms. Rails `sgid`, Action Text, and Active
Storage fields are adapter implementation details and never public contracts.

The provisional v1 shape is:

```html
<lexxy-attachment
  data-lexxy-version="1"
  data-kind="mention"
  data-reference="opaque-protected-reference"
  caption="optional user-authored caption"
  alt="optional user-authored alternative text">
</lexxy-attachment>
```

The optional `caption` and `alt` attributes carry user-authored text. Unlike
expiring URLs or presentation metadata, they cannot be re-resolved from the
reference, so canonicalization preserves them after sanitization. Attachment
resolvers must carry them into hydrated editor and rendered representations.

The reference is stable and opaque. Authorization is still enforced by the
resolver; possession of a signed token alone doesn't grant access.

Stored content never treats an expiring download URL or embedded presentation
HTML as authoritative. Hydration resolves current editor representations and
authorized URLs. Rendering independently resolves the current trusted view.

## Round trip

The required invariant is:

```text
canonical storage HTML
  -> hydrate for editor
  -> edit
  -> canonicalize and validate
  -> canonical storage HTML
  -> resolve and sanitize for rendering
```

Golden fixtures will cover ordinary formatting, tables, code, attachments,
mentions, embeds, missing entities, revoked access, and schema upgrades.
