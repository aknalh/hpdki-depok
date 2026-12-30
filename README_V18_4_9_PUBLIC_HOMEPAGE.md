# HPDKI Depok V18.4.9 — Public Homepage Foundation

## Changes
- `index.html` (Beranda) can now be opened without a signed-in session.
- `profil.html` (Profil Organisasi) is public, consistent with the public website navigation.
- Existing public pages remain public: `berita.html`, `statistik-ternak.html`, and `peta-peternakan.html`.
- All other application pages continue to require a confirmed authenticated session through the existing website login flow.
- No Supabase RLS policies, database grants, Auth UID, or member data were changed.

## Files changed
- `assets/entry.js`: public-page allowlist and cache-busting version.
- `assets/app.js`: matching frontend route guard and cache-busting version.

## Verification
- JavaScript syntax checked with `node --check` for `assets/entry.js` and `assets/app.js`.
- This source-level check does not replace browser testing on the deployed Netlify site.
