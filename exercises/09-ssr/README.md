# 09 SSR Exercise Set

This runnable exercise set introduces Angular SSR on a small catalog surface before the broader Phase 4 platform app is scaffolded. It focuses on route-level rendering choices, transfer-state boundaries, and hydration-safe browser-only state.

## Goal

Repair the detail route so the browser-only saved note does not participate in the server HTML or first hydrated render, while preserving the prerendered catalog index and the server-rendered detail route.

## Structure

- `starter/` contains the learner-facing Angular 21 SSR project with a prerendered catalog route, a server-rendered detail route, and intentionally skipped SSR review assertions
- `solution/` contains the reviewed Angular 21 solution with a hydration-safe browser boundary and Playwright assertions that prove the fix

## Focus

- choosing prerendered, server-rendered, and client-rendered routes intentionally
- keeping transfer state explicit on the detail route
- diagnosing browser-only logic that causes hydration mismatch
- verifying server HTML and hydrated browser behavior with Playwright

## Run The Exercise

- Starter: `pnpm --filter ssr-exercise-starter start`
- Solution: `pnpm --filter ssr-exercise-solution start`
- Starter build check: `pnpm --filter ssr-exercise-starter build`
- Starter SSR smoke review: `pnpm --filter ssr-exercise-starter test:e2e`
- Solution build check: `pnpm --filter ssr-exercise-solution build`
- Solution SSR review suite: `pnpm --filter ssr-exercise-solution test:e2e`

## Acceptance Criteria

- the starter and solution both remain runnable Angular 21 SSR workspaces
- the catalog index remains prerendered while the detail route remains server-rendered
- the learner repairs the browser-only note so it does not change the server HTML before hydration completes
- the solution uses a clear post-hydration browser boundary instead of hiding the bug behind broad SSR disablement
- the reviewed assertions prove both the server HTML boundary and the hydrated browser recovery path

## Validation Notes

This exercise pair is part of the root runnable-workspace baseline. Root validation now builds both packages and runs their Playwright SSR review suites.