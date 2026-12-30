# HPDKI Depok V18.4.5 — Single UID Administrator & Membership

- Frontend deduplicates RPC results by UID before rendering.
- RPC returns one record per Auth UID and derives membership from `member_directory` and `membership_applications`.
- Role remains sourced from `profiles.role`; an active Super Admin member retains both admin and member access on one account.
- No account, profile, application, directory row, role, or membership number is deleted or changed.

## Apply
1. Run `supabase/migration_v18_4_5_single_uid_admin_membership.sql` in Supabase SQL Editor.
2. Deploy the `hpdki` folder to Netlify.

## Verify
```sql
SELECT id,email,role,membership_status,membership_number
FROM public.admin_list_registered_users() ORDER BY created_at DESC;
```
Aknalh should appear once with role `super_admin`, status `active`, and membership number `HPDKI-DPK-2026-00001`.

This migration does not alter Member Center or Messenger access gates; it preserves the existing active-member eligibility logic.
