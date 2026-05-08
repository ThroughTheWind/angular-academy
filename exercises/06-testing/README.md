# 06 Testing Exercise Set

This runnable exercise set turns the testing-foundations module into a real implementation surface. It reuses the Phase 2 CRUD feature so the learner can write tests against a routed Angular feature with a store, HTTP bootstrap load, resolver, guard, and reactive form.

## Goal

Write the first Vitest-based Angular testing slice for the release-request workspace. The learner should choose the smallest boundaries that answer distinct feature questions instead of recreating the whole app in one broad test file.

## Structure

- `starter/` contains the learner-facing Angular 21 project with Vitest wired and TODO-based test files
- `solution/` contains a reviewed Angular 21 solution with a store test, resolver test, guard test, and component test slice

## Focus

- test-scope decisions
- Angular TestBed configuration that stays proportionate to the behavior under test
- HTTP, router, async, and signal-aware collaboration in Vitest
- readable component tests for reactive forms
- rejecting broad overlapping tests

## Run The Exercise

- Starter: `pnpm --filter testing-exercise-starter start`
- Solution: `pnpm --filter testing-exercise-solution start`
- Starter build check: `pnpm --filter testing-exercise-starter build`
- Starter test check: `pnpm --filter testing-exercise-starter test:run`
- Solution build check: `pnpm --filter testing-exercise-solution build`
- Solution test check: `pnpm --filter testing-exercise-solution test:run`

## Acceptance Criteria

- the starter and solution both remain runnable Angular 21 workspaces
- the learner writes at least one store-level test that proves HTTP bootstrap and signal-backed state behavior
- the learner writes at least one router collaboration test at the resolver or guard boundary
- the learner writes at least one component test for the reactive editor instead of pushing that behavior into a larger routed test
- the solution demonstrates distinct boundaries rather than repeating the same visible outcome across every test file

## Validation Notes

This exercise pair is part of the root runnable-workspace baseline. Root validation now builds both packages and runs their Vitest suites.