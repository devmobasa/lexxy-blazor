# Accessibility and Content Security Policy baseline

## Accessibility contract

Lexxy.Blazor targets WCAG 2.2 AA for the shipped editor and default styles.
`AccessibleLabel` names the contenteditable surface and defaults to “Rich text
editor”. Host applications should provide a page-specific label when multiple
editors need distinct names. Structured insertions require accessible text;
their transient visual presentation is never the rendering trust boundary.

The browser gate runs axe-core's WCAG 2 A/AA, WCAG 2.1 A/AA, and WCAG 2.2 A/AA
rules against every Server, WebAssembly, and Auto host in Chromium, Firefox,
and WebKit. Any serious or lower-impact rule violation fails the job.

| Surface | Keyboard contract | Focus/result contract |
| --- | --- | --- |
| Editor | Tab enters; normal editing and platform selection keys | Visible editor focus ring |
| Toolbar | Tab/Shift+Tab; Enter/Space activates | Disabled/read-only controls are inert and named |
| Dropdowns | Enter/Space opens; arrows navigate; Escape closes | Focus returns to its trigger/editor |
| Links | Platform shortcut opens editor; Enter confirms; Escape cancels | Existing text remains until confirmation |
| Tables | Tab moves through cells; editor commands remain keyboard reachable | Selection remains inside the owned editor |
| Code language | Keyboard-openable menu; arrows and Enter select; Escape closes | Selected language remains announced |
| Attachments | Picker is keyboard reachable; undo/remove use editor commands | Filename/alternative text remains readable |
| Prompts | Arrows move; Enter/Tab select; Escape closes | `listbox`, `option`, and active-descendant state |
| Mentions/embeds | Prompt/explicit command insertion; undo reverts | Accessible text survives editor presentation |

Automated checks complement, but do not replace, release-time keyboard and
screen-reader passes. Release verification records browser/OS/screen-reader
versions, zoom/reflow, forced colors, reduced motion, touch targets, IME, and
localization expansion. A critical unresolved blocker prevents release.

## Enforced sample CSP

Set `LEXXY_STRICT_CSP=1` to enable the policy used by browser CI. Every response
gets a cryptographically random nonce for ASP.NET Core's inline import map. The
policy uses `script-src 'self' 'nonce-…'` without `unsafe-inline` or
`unsafe-eval`; WebAssembly hosts additionally require the narrower
`wasm-unsafe-eval` source expression.

The remaining directives are:

```text
default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none';
style-src-elem 'self'; style-src-attr 'unsafe-inline';
img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self';
connect-src 'self' ws: wss:; worker-src 'self' blob:; form-action 'self'
```

`style-src-attr 'unsafe-inline'` is intentionally isolated from scripts and
stylesheet elements because the pinned Lexxy toolbar, popovers, selection
helpers, and attachment dimensions apply runtime style properties. `data:` is
limited to images (including the sample favicon), while `blob:` is limited to
image/media/worker presentation. WebSocket schemes support Interactive Server
development transport. Production hosts should narrow those schemes to their
actual deployment origins.

The harness runs axe on a dedicated page and removes the `Content-Security-Policy`
response header for that scan. Browser CI runs the regression probes on a
separate page with the sample CSP enforced. The harness loads both sets of
scripts through intercepted same-origin URLs. On the regression page it installs
a `securitypolicyviolation` listener before navigation and fails on any violation
or CSP console error, including those raised during prompts, uploads, extensions,
previews, remount, and disposal.
