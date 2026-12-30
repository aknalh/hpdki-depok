# HPDKI Depok V18.5.5 — GitHub & Android preparation

## Status
This package preserves the V18.5.5 static HTML/CSS/JavaScript source and adds a separate Capacitor 8 scaffold. It does not deploy to Netlify, change Supabase, or generate a signed APK by itself.

## Requirements
- Node.js 22 or newer
- npm
- Android Studio with Android SDK for Android build
- Git for GitHub source control

## First local setup
```bash
npm install
npm run build:web
```

The `build:web` command copies the website's static runtime files into `www/`. Supabase SQL and project configuration files are intentionally excluded from the Android web bundle but remain in the source repository.

## Add Android platform (run once)
```bash
npx cap add android
```

## Sync after web changes
```bash
npm run android:sync
```

## Open Android project
```bash
npm run android:open
```

Build and test the app in Android Studio. For a distributable APK, configure signing in Android Studio and build a release APK. Keep signing keystores and passwords outside GitHub.

## Proposed Android application ID
`id.or.hpdki.depok`

This identifier is a proposal. Confirm it before publishing or distributing broadly; changing it later can affect app identity and update compatibility.

## Security notes
- `assets/config.js` currently contains the Supabase project URL and a publishable/anon key. A publishable key is intended for client use; database access must still be protected by RLS and restricted RPC permissions.
- Never put a Supabase `service_role` key, secret key, email provider secret, or Android signing password in frontend files or GitHub.
- Do not commit `.env` files, keystores, or signing credentials.

## Verification still required
Before APK release, test sign-in and sign-out, email callback/deep links, member and admin access, map/GPS, image uploads, Messenger, news sharing, and all important pages on a real Android device. Verify any external CDN dependency under Android WebView and on slow/mobile networks.
