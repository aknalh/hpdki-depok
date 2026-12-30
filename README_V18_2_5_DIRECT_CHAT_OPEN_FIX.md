HPDKI V18.2.5 — DIRECT CHAT OPEN FIX

Diagnosis from user recording:
- Member picker accepts selection and shows "Membuka chat…".
- UI returns to inbox without opening a conversation.

Fix:
- Normalize the RPC return value (UUID string or object).
- Refresh inbox and resolve the exact conversation ID.
- If the new conversation is not in the refreshed inbox, fetch that exact conversation and its membership rows as a fallback.
- Validate that current member is included in the conversation.
- Make openConversation resolve an ID from the database rather than silently returning when the in-memory list is stale.
- Surface explicit database/RLS errors to the user and console.
- Preserve current SQL/RLS/RPC contract; no database migration.

Local validation: JavaScript syntax and ZIP integrity.
Production browser test still required.
