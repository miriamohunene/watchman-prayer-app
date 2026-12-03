# The Watchman - Store Handoff
Stack: React 19 + Vite + Tailwind 4, Express + tRPC, Drizzle (MySQL/TiDB), Capacitor 
(appId com.watchman.prayer). No secrets are included; see DEPLOYMENT.md and STORE_RELEASE.md.

## Steps (on a Mac for iOS; Mac/Windows/Linux for Android)
1. Install Node 20+, pnpm, then: pnpm install
2. Deploy the backend first (see DEPLOYMENT.md) and note its HTTPS URL.
3. export VITE_API_BASE_URL=https://YOUR-API-DOMAIN
   export MOBILE_API_ORIGINS=capacitor://localhost,http://localhost,https://localhost
4. pnpm mobile:build   (builds web + cap sync)
5. iOS: pnpm mobile:ios -> Xcode: set Team, signing, Archive, upload to App Store Connect.
   Android: pnpm mobile:android -> Android Studio: Build > Generate Signed Bundle (AAB), upload to Play Console.
6. Server env vars you must set yourself: DATABASE_URL, JWT_SECRET, Stripe keys (if used), OPENAI/LLM keys.
Known gaps: Manus OAuth needs a deep-link callback for native; use email/password in native builds.
Subscriptions: Apple/Google generally require in-app purchase for digital subscriptions - review before submit.
