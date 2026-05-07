# 05 Routing Exercise Set

This runnable exercise set teaches how route structure, access control, and route-readiness data should be owned by the router instead of being scattered across routed components.

## Goal

Take an operations workspace whose routes grew organically and refactor it so the request feature has a coherent route branch, edit access is handled by a guard, and route-readiness data is prepared by a resolver.

The starter intentionally keeps request detail and edit routes scattered across the top level, repeats access checks inside routed components, and loads request data directly from route params in those screens. The learner's job is to move those concerns to the right router abstractions without hiding screen-specific UI behavior.

## Structure

- `starter/` contains the learner-facing Angular 21 project
- `solution/` contains a reviewed Angular 21 solution with nested routes, a guard, and a resolver

## Focus

- route structure
- nested and parameterized routes
- access control with guards
- route-readiness data with resolvers
- keeping screen-specific UI behavior in routed components

## Run The Exercise

- Starter: `pnpm --filter routing-exercise-starter start`
- Solution: `pnpm --filter routing-exercise-solution start`
- Starter build check: `pnpm --filter routing-exercise-starter build`
- Solution build check: `pnpm --filter routing-exercise-solution build`

## Acceptance Criteria

- the UI stays runnable before and after the refactor
- related request screens are grouped under a clearer feature route branch
- edit access is handled by a guard instead of by the routed component after activation
- route-readiness request data is handled by a resolver where appropriate
- the starter and solution remain easy to compare

## Validation Notes

This repository's root validator does not include this exercise pair yet. Use the package build commands above to validate it until phase 2 runnable-workspace validation is expanded.