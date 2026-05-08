# Accessibility Exercise Starter

This starter workspace reuses the Phase 2 CRUD feature surface so the learner can review a routed Angular flow for accessibility and UX quality without inventing a new domain or waiting for a later platform app.

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- Lower-layer test watch: `pnpm test`
- Lower-layer test run: `pnpm test:run`
- Accessibility review run: `pnpm test:e2e`

## Starter State

- the application code is runnable
- the lower-layer Vitest setup is present but not the focus of this exercise
- the Playwright config is already wired to start the app locally
- one routed smoke check passes, while the higher-value accessibility review assertions remain intentionally skipped
- the learner is expected to replace those skipped checks with a small repair-oriented accessibility review slice
