# HPDKI Depok V18.2.0 — Release Notes

**Module:** Advanced Messenger  
**Base:** V18.1.0 Database Integrity & Audit

### Included
- Leadership-only additional group creation.
- Group member add/remove controls, enforced by server-side RPC authorization.
- Conversation search and in-loaded-history message search.
- Sender-only text edit (15-minute window) and sender-only soft-delete.
- Realtime refresh on message updates; unread count excludes soft-deleted messages.
- Existing direct chat, main group, realtime, presence, typing, receipts, emoji, private attachments, and member access checks retained.

### Files added
- `assets/member-chat-v182.js`
- `supabase/migration_v18_2_0_advanced_messenger.sql`
- `supabase/verify_v18_2_0_advanced_messenger.sql`
- `README_V18_2_0_ADVANCED_MESSENGER.md`

### Files updated
- `member-center.html`
- `assets/member-chat.js`
- `assets/member-center.css`

### Important
The SQL migration must be applied to the existing Supabase project before deploying the source. Live database permissions, Realtime, and two-account behavior have not been executed from this build environment. Do not consider production deployment complete until the verification SQL and two-member tests pass.
