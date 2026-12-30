HPDKI V18.2.6 — DIRECT CHAT BUTTON BINDING FIX

Root cause confirmed from V18.2.5 source:
- startDirectChat() existed, but no click event listener was attached to #hcStartDirect.
- Therefore the button did nothing when tapped; the RPC was never called.

Fix:
- Bind #hcStartDirect click event to startDirectChat().
- Preserve V18.2.5 RPC result handling, exact conversation fallback, and error reporting.
- No SQL, RLS, RPC signature, schema, or member data changes.

Validation:
- JavaScript syntax check.
- Confirmed exactly one click listener is present.
- ZIP integrity check.
