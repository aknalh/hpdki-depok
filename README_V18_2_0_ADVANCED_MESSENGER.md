# HPDKI Depok V18.2.0 — Advanced Messenger

## Basis source
V18.1.0 Database Integrity & Audit. Existing member authentication, direct messaging, main group, realtime subscriptions, presence, typing indicator, unread count, read receipts, emoji, and private attachments are retained.

## New capabilities
- Leadership-only creation of additional chat groups (Super Admin, Ketua, Sekretaris).
- Add/remove active HPDKI members from groups. Server-side checks require the group creator or an authorized leadership role.
- Search conversation list and loaded message history.
- Edit own text-only messages within 15 minutes.
- Soft-delete own messages; the message is hidden from normal chat queries while preserving the database row.
- Realtime message subscriptions now refresh on message updates as well as inserts.
- Unread counts exclude soft-deleted messages.

## Database migration
1. Back up the Supabase project before applying schema changes.
2. Open Supabase Dashboard → SQL Editor.
3. Run the entire `supabase/migration_v18_2_0_advanced_messenger.sql` once.
4. Run `supabase/verify_v18_2_0_advanced_messenger.sql` and check that all five RPCs are executable by `authenticated` and not by `anon`, and that RLS remains enabled on all three chat tables.
5. Do not run the migration repeatedly if it has completed successfully; it uses `CREATE OR REPLACE FUNCTION` and is designed to be additive, but operationally apply once.

## Deployment
Deploy the complete `hpdki` folder to the existing Netlify site `hpdkidepok.netlify.app` (do not create a new site).

## Access model
- Existing active/approved membership gate remains in place.
- Group creation is limited to `profiles.role` values `super_admin`, `ketua`, and `sekretaris`.
- Group membership changes are validated by database RPCs, not trusted to frontend controls.
- Editing and deleting messages are limited to the sender; editing is limited to 15 minutes.
- No service-role key is added to frontend code.

## Existing limitations retained
- Browser notifications and sound depend on the Member Center tab/session being active and browser permission.
- Push notification after the browser/site is fully closed is not included; it requires Web Push subscriptions, VAPID keys, and a server-side sender/Edge Function.
- Message search covers the currently loaded message history (maximum 250 messages in the existing client).
- Attachments remain private in the existing `hpdki-chat` bucket.

## Validation performed on source package
- `node --check` on `assets/member-chat.js` and `assets/member-chat-v182.js`.
- ZIP integrity check.
- SQL migration and live Realtime behavior still require execution and verification in the user's Supabase project.
