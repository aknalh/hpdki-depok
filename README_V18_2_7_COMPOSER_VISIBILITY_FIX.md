HPDKI V18.2.7 — COMPOSER VISIBILITY FIX

Issue:
- On mobile, the chat message area consumed the available panel height and pushed/clipped the typing composer below the visible chat panel.

Fix:
- Make the active chat a constrained flex column within the chat shell.
- Set the message feed to flex: 1 1 0 and min-height: 0 so it yields space.
- Keep composer wrapper non-shrinking at the bottom of the active chat.
- Keep textarea and action buttons in a single responsive row.
- Respect device safe-area inset at the bottom.
- Apply the same layout to direct and group conversations.

No SQL, RLS, RPC, schema, or member-data changes.
Local validation: ZIP integrity; CSS source patch inspection. Browser/device test remains required.
