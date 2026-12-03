# WatchMan Frontend and Backend Deployment

This repository contains the complete WatchMan React/Vite frontend, Express/tRPC backend, Drizzle schema, prayer library, and Capacitor projects.

## What runs in production

The production server serves both pieces from one HTTPS origin:

- React frontend: built into `dist/public`
- Express backend: `dist/index.js`
- tRPC API: `/api/trpc`
- OAuth callback: `/api/oauth/callback`
- Static legal pages: `/privacy` and `/terms`
- Database: MySQL/TiDB-compatible database through `DATABASE_URL`

## Required environment variables

Set these in the hosting provider's private environment-variable panel. Do not commit them or put them in the mobile bundle:

```text
DATABASE_URL=mysql://...
JWT_SECRET=<long-random-secret>
NODE_ENV=production
VITE_APP_ID=<Manus OAuth app id, if OAuth is enabled>
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im
OWNER_OPEN_ID=<owner id, if required>
OWNER_NAME=<owner name>
BUILT_IN_FORGE_API_URL=<server-side Manus API URL, if AI/storage features use it>
BUILT_IN_FORGE_API_KEY=<server-side private key, if required>
VITE_FRONTEND_FORGE_API_URL=<public frontend API URL, if required>
VITE_FRONTEND_FORGE_API_KEY=<public frontend key, only if required by the current integration>
VITE_ANALYTICS_ENDPOINT=<optional>
VITE_ANALYTICS_WEBSITE_ID=<optional>
MOBILE_API_ORIGINS=capacitor://localhost,http://localhost,https://localhost
```

Stripe variables are only needed if the donation flow is enabled in production:

```text
STRIPE_SECRET_KEY=<private Stripe key>
STRIPE_WEBHOOK_SECRET=<private webhook signing secret>
VITE_STRIPE_PUBLISHABLE_KEY=<public Stripe key>
```

## Deploy with a Node host

Use Render, Railway, Fly.io, a VPS, or another Node 22 host:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm build
pnpm db:push       # run once, after DATABASE_URL is configured
pnpm start
```

The service must listen on the provider's `PORT`. The app defaults to port 3000 when `PORT` is not set.

Recommended health check:

```text
https://YOUR-DOMAIN/
```

The server serves the frontend and API from the same domain, which avoids browser CORS issues for the normal web app.

## Deploy with Docker

The included `Dockerfile` builds the frontend and backend in a Node 22 image:

```bash
docker build -t watchman .
docker run --env-file /path/to/private.env -p 3000:3000 watchman
```

Set the hosting provider's start command to `node dist/index.js` if it does not use the Dockerfile.

## Build the mobile app against the deployed backend

After the HTTPS production domain is live:

```bash
export VITE_API_BASE_URL=https://YOUR-DOMAIN
export MOBILE_API_ORIGINS=capacitor://localhost,http://localhost,https://localhost
pnpm mobile:build
```

`VITE_API_BASE_URL` is compiled into the mobile web bundle. It must be the backend's public HTTPS origin, not `localhost` and not a temporary preview URL.

Then open the native project:

```bash
pnpm exec cap open android  # Android Studio
pnpm exec cap open ios      # Xcode on macOS
```

## Database and deployment order

1. Create the production MySQL/TiDB database.
2. Configure private environment variables.
3. Deploy the server.
4. Run `pnpm db:push` once against the production database.
5. Confirm the website, sign-in, prayer activity, Bible reader, and legal pages.
6. Build Capacitor with `VITE_API_BASE_URL` set to the live HTTPS domain.
7. Test the Android and iOS apps on physical devices.

## Do not deploy these files or values

Never publish or commit `.env*`, `.project-config.json`, database URLs, JWT secrets, Forge keys, Stripe secrets, OAuth private credentials, release keystores, signing certificates, or provisioning profiles.
