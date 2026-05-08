# Accessibility Exercise Solution

This reviewed solution workspace shows one defensible accessibility review slice layered on top of the same routed Phase 2 CRUD feature.

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- Lower-layer test watch: `pnpm test`
- Lower-layer test run: `pnpm test:run`
- Accessibility review run: `pnpm test:e2e`

## Starter State

- the application code is runnable
- routed loading feedback is announced while the workspace waits on HTTP seed data
- request action links expose contextual accessible names instead of repeated generic labels
- invalid form submission moves focus to the first invalid control and announces a repair summary
- the slice stays inside Playwright assertions that reflect accessibility review work rather than full audit tooling
