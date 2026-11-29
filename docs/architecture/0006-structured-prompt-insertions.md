# 0006: Structured prompt insertions use canonical references

Status: Accepted

Prompt items may insert editable text or an ordered collection of
`LexxyStructuredInsertion` values. A definition selects one insertion mode for
all of its items because Lexxy configures insertion semantics at the prompt
level. Structured collections preserve order and duplicates.

The public descriptor contains a host-defined `Kind`, opaque `Reference`, and
text-only editor presentation. The bridge translates those fields to Lexxy's
transient `sgid` and `application/vnd.lexxy.{kind}` representation. Rails terms
do not cross the public API.

Lexxy internally enables attachment nodes for these structured content types,
without enabling the bridge's file-upload adapter or requiring an attachment
endpoint. This keeps entity insertion independent from user file uploads.
Provider-backed structured prompts declare their complete kind allowlist on the
definition so those node types are enabled before the first result arrives.
Provider results containing an undeclared kind are rejected at the .NET/browser
boundary.

Canonicalization authorizes every reference, rejects unsupported schema
versions and malformed kinds, and stores only the v1 `data-kind` and
`data-reference` attributes. Prompt presentation is never persisted or trusted
for rendering. Hydration and trusted rendering remain the responsibility of the
host's `ILexxyReferenceResolver`, so labels and access decisions are current.
