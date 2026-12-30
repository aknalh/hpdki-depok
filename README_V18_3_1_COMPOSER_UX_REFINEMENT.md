HPDKI V18.3.1 — WHATSAPP-LIKE COMPOSER REFINEMENT

Changes:
- Rebuilt the composer DOM as one unified rounded input capsule.
- Emoji, message textarea, and attachment control now sit inside the same capsule.
- Send action is a separate fixed 48px circular button (not a stretched pill).
- Explicit accessible labels added to message input and controls.
- Existing element IDs retained, preserving JS handlers for emoji, attachments, and send.
- Existing desktop and mobile chat data flows, RPC, RLS, and schema are untouched.

Validation:
- Confirmed all existing JS target IDs remain present.
- Confirmed composer markup has one form, one input capsule, and one submit action.
- ZIP integrity checked.
- Real Android keyboard/device visual check is still required after deployment.
