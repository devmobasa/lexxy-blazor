# 0003: Host-owned attachment transport

Status: Accepted

## Decision

`Lexxy.Blazor` converts picker, paste, and drop files into Lexxy pending handles
and uploads them to one root-relative endpoint. The bridge obtains an ASP.NET
Core antiforgery token, uses same-origin credentials, reports progress/errors,
and replaces a pending handle only after the server returns a stable opaque
reference.

`Lexxy.Blazor.AspNetCore` supplies the transport but never chooses storage. A
host implements `ILexxyAttachmentStore` and may replace
`ILexxyContentContextFactory` to establish its tenant boundary. Uploads are
authenticated by default and pass antiforgery, request-size, MIME, and filename
gates before the adapter receives the stream.

The adapter remains responsible for content sniffing, malware policy,
authorization, storage encryption, retention, and cleanup. In particular,
uploads not referenced by a later canonical document must expire; successful
transport alone does not make an attachment durable.

## Consequences

- Endpoint references are URL-safe opaque identifiers, not provider keys.
- Canonical HTML removes transient download URLs; hydration resolves authorized
  URLs for the current user and tenant.
- Cross-origin upload targets are rejected by the component contract.
- Provider-specific direct-upload protocols belong in host adapters, not the
  render-mode-neutral component.
