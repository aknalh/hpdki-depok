# HPDKI Depok V18.2.2 — Messenger Group Panel Fix

- Group tools open as a centered dialog, not an inline inbox panel.
- Added close button and Escape-key dismissal.
- Member picker is compact and scrollable.
- Explicit hidden-state CSS prevents hidden panels from displaying.
- No database migration; existing data, RLS and RPC are retained.
- Local syntax and ZIP integrity checks performed; verify rendered UI on Netlify.
