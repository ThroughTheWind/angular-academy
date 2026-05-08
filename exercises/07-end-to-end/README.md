# 07 End-To-End Exercise Set

This runnable exercise set turns the end-to-end and quality-automation module into a real Playwright surface. It reuses the same Phase 2 CRUD feature and lower-layer Vitest setup from the testing exercise so the learner can decide what the browser should uniquely prove.

## Goal

Write the first Playwright slice for the release-request workspace. The learner should choose a small set of browser journeys that protect routed release risk without re-proving store, router, HTTP, or reactive-form details that already have lower-layer coverage.

## Structure

- `starter/` contains the learner-facing Angular 21 project with lower-layer Vitest coverage plus a Playwright smoke path and intentionally skipped higher-value journeys
- `solution/` contains a reviewed Angular 21 solution with a routed smoke journey, an access-control journey, and a create-request journey

## Focus

- high-value browser journey selection
- Playwright routing and navigation confidence
- release-risk assertions that only the browser surface proves clearly
- quality assertions that stay proportionate to the journey
- rejecting overlapping browser coverage

## Run The Exercise

- Starter: `pnpm --filter end-to-end-exercise-starter start`
- Solution: `pnpm --filter end-to-end-exercise-solution start`
- Starter build check: `pnpm --filter end-to-end-exercise-starter build`
- Starter end-to-end check: `pnpm --filter end-to-end-exercise-starter test:e2e`
- Solution build check: `pnpm --filter end-to-end-exercise-solution build`
- Solution end-to-end check: `pnpm --filter end-to-end-exercise-solution test:e2e`

## Acceptance Criteria

- the starter and solution both remain runnable Angular 21 workspaces
- the learner keeps browser coverage focused on two or three distinct journey purposes
- at least one journey proves guarded or access-controlled navigation through the real router
- at least one journey proves a release-critical routed submission or save path
- the solution includes a quality assertion that belongs at the browser layer without turning the suite into a full accessibility audit

## Validation Notes

This exercise pair is part of the root runnable-workspace baseline. Root validation now builds both packages and runs their Playwright suites.