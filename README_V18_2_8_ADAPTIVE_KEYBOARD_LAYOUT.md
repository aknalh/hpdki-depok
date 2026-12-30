HPDKI V18.2.8 — ADAPTIVE KEYBOARD LAYOUT

- Chat panel height now follows window.visualViewport (Android/iOS visible viewport).
- When the software keyboard opens, the panel contracts to the visible area and the composer remains inside it.
- When the keyboard closes, the panel expands to the available viewport height.
- Message feed flexes and scrolls independently; composer remains at the bottom.
- Textarea grows with content up to 112px and then scrolls internally.
- Uses safe-area inset for devices with bottom gesture/navigation areas.

No SQL/RLS/RPC/schema/member data changes.
Local validation: JavaScript syntax and ZIP integrity. Real-device keyboard behavior still requires deployment test.
