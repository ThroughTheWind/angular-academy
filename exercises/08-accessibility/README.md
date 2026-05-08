# 08 Accessibility Exercise Set

This runnable exercise set turns the accessibility and UX quality module into a real routed review surface. It reuses the Phase 2 CRUD feature so the learner can repair accessible names, focus recovery, and feedback semantics on a credible Angular feature instead of auditing abstract examples.

## Goal

Review the main request-management flow and implement a small, concrete accessibility repair slice. The learner should improve semantic clarity, keyboard and focus behavior, and routed feedback quality without turning the exercise into a full formal audit.

## Structure

- `starter/` contains the learner-facing Angular 21 project with the current routed feature and intentionally skipped accessibility-review assertions
- `solution/` contains a reviewed Angular 21 solution with focused accessibility repairs and Playwright assertions for those repairs

## Focus

- contextual accessible names in routed action UI
- focus recovery after invalid form submission
- live or announced feedback for routed loading and validation states
- keeping accessibility work tied to feature ownership boundaries
- improving the main user path before introducing formal audit tooling

## Run The Exercise

- Starter: `pnpm --filter accessibility-exercise-starter start`
- Solution: `pnpm --filter accessibility-exercise-solution start`
- Starter build check: `pnpm --filter accessibility-exercise-starter build`
- Starter accessibility review check: `pnpm --filter accessibility-exercise-starter test:e2e`
- Solution build check: `pnpm --filter accessibility-exercise-solution build`
- Solution accessibility review check: `pnpm --filter accessibility-exercise-solution test:e2e`

## Acceptance Criteria

- the starter and solution both remain runnable Angular 21 workspaces
- the learner improves at least one routed loading or feedback state so it is announced meaningfully
- the learner improves at least one repeated generic action label with contextual accessible naming
- the learner improves keyboard and focus recovery for the main form path
- the solution stays focused on high-value repairs rather than pretending to complete a full accessibility certification

## Validation Notes

This exercise pair is part of the root runnable-workspace baseline. Root validation now builds both packages and runs their Playwright accessibility review suites.