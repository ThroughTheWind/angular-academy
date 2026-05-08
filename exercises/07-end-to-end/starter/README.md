# End-To-End Exercise Starter

This starter workspace reuses the Phase 2 CRUD feature surface and its lower-layer Vitest slice so the learner can add a small, high-value Playwright suite instead of inventing a new domain.

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- Lower-layer test watch: `pnpm test`
- Lower-layer test run: `pnpm test:run`
- End-to-end run: `pnpm test:e2e`

## Starter State

- the application code is runnable
- the lower-layer Vitest and Angular TestBed setup is already wired
- the Playwright config is already wired to start the app locally
- one smoke journey passes, while the higher-value access-control and submission journeys remain intentionally skipped
- the learner is expected to replace those skipped journeys with a defensible browser slice
