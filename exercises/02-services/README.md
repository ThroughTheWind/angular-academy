# 02 Services Exercise Set

This runnable exercise set teaches service boundaries and dependency injection without changing the feature shape more than necessary.

## Goal

Take a support-queue feature that already has presentational components and refactor its state ownership into a feature service.

The starter intentionally keeps filter state, ticket selection, derived summary state, and local persistence inside the root component. The learner's job is to move those responsibilities into a service while preserving clear layout composition and a justifiable provider scope.

## Structure

- `starter/` contains the learner-facing Angular 21 project
- `solution/` contains a reviewed Angular 21 solution with a feature-scoped queue service

## Focus

- service boundaries
- dependency injection
- provider scope
- derived feature state
- keeping presentational components aligned across starter and solution

## Run The Exercise

- Starter: `pnpm --filter services-exercise-starter start`
- Solution: `pnpm --filter services-exercise-solution start`
- Starter build check: `pnpm --filter services-exercise-starter build`
- Solution build check: `pnpm --filter services-exercise-solution build`

## Acceptance Criteria

- the UI stays runnable before and after the refactor
- a dedicated service owns queue filters, selection, persistence, and derived summary logic
- the chosen provider scope is deliberate and explainable
- the root component still handles screen composition and direct event wiring
- presentational child components remain easy to compare between starter and solution

## Validation Notes

This repository's root validator does not include this exercise pair yet. Use the package build commands above to validate it until phase 2 runnable-workspace validation is expanded.