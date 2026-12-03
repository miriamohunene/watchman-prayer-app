# Watchman load testing

This directory contains a guarded, read-only k6 test for the Watchman homepage and public community read API. It does not sign in, create accounts, submit testimonies, trigger payments, or write application data.

## Before testing production

The current public production hostname returns HTTP 403 before requests reach the application. Resolve the deployment visibility/domain access issue first. Then coordinate the test window with the hosting provider and rate-limit policy. Do not run the test against real users or while payment/account operations are being performed.

The script refuses public targets unless `CONFIRM_PUBLIC_LOAD_TEST=1` is set. This is intentional: the confirmation must be explicit in the command and should only be used after the target and test window are approved.

## Local smoke run

Install k6 separately from the application dependencies, then run against a local or preview server:

```bash
TARGET_URL=http://localhost:3000 TEST_PROFILE=smoke pnpm load:test
```

The available profiles are:

- `smoke`: ramps to 3 VUs for a short verification.
- `beta`: ramps to 15 VUs for a controlled beta test.
- `capacity`: ramps to 25 VUs and should only be run after the beta profile is stable.

For a preview target:

```bash
TARGET_URL=https://YOUR_PREVIEW_HOST TEST_PROFILE=smoke CONFIRM_PUBLIC_LOAD_TEST=1 pnpm load:test
```

## Multi-region Grafana Cloud k6 run

The script declares a 40/30/30 distribution across Ashburn, Dublin, and Singapore using Grafana Cloud k6 load zones. Authenticate with a Grafana Cloud k6 token without committing it to the repository:

```bash
k6 cloud login
TARGET_URL=https://YOUR_PUBLIC_DOMAIN \
TEST_PROFILE=smoke \
CONFIRM_PUBLIC_LOAD_TEST=1 \
pnpm load:test:cloud
```

List the load zones available to your Grafana Cloud stack before changing the distribution:

```bash
k6 cloud load-zone list
```

For a first public test, use `smoke`. Increase to `beta` only after confirming that the 403 is resolved, the rate limiter is coordinated for the temporary load-test IPs, and database connection/latency metrics are visible. Do not start with `capacity`.

## What to monitor

During the run, watch HTTP error rate, p95/p99 latency, API instance CPU/memory, active database connections, queued connections, TiDB slow-query latency, and rate-limit responses. Stop the test if error rate exceeds 1%, p95 latency exceeds 2.5 seconds, database connections approach the configured limit, or the platform begins returning sustained 429/5xx responses.

The test is deliberately read-only. Add authenticated journeys only in a separate approved script using dedicated test accounts and cleanup procedures.
