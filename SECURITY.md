# Security policy

## Supported versions

Lexxy.Blazor is currently a preview. Security fixes are provided for the latest
published `0.1.x` preview only.

| Version | Supported |
| --- | --- |
| Latest `0.1.x` preview | Yes |
| Older previews | No |

## Reporting a vulnerability

Please report suspected vulnerabilities privately through the repository's
[GitHub vulnerability reporting form](https://github.com/devmobasa/lexxy-blazor/security/advisories/new).
Do not disclose a vulnerability in a public issue, discussion, or pull request.

Include the affected version, hosting model, reproduction steps, expected and
observed behavior, and any known impact. Reports involving editor HTML,
attachments, authorization, cross-site scripting, or content sanitization are
especially useful when they include the smallest hostile input that reproduces
the problem.

You should receive an acknowledgement within seven days. After validation, the
maintainer will coordinate a fix and disclosure timeline with the reporter.

## Security boundary

Browser-side sanitization protects editor usability, but it is not a trusted
persistence or rendering boundary. Applications must use the server content
pipeline for untrusted HTML and must provide authorization-aware attachment
storage and reference resolution.
