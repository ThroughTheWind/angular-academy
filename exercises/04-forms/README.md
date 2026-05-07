# 04 Forms Exercise Set

This runnable exercise set teaches how to choose and structure the right Angular form model for a feature that has outgrown a simple starting point.

## Goal

Take a release-request form that currently handles conditional fields, cross-field validation, and submission state through a crowded template-driven component, and refactor it into a clearer form structure.

The starter intentionally keeps conditional rules and cross-field checks close to the template. The learner's job is to choose a form approach that makes those rules easier to understand while keeping submit-in-progress and server-failure state visible in the component.

## Structure

- `starter/` contains the learner-facing Angular 21 project
- `solution/` contains a reviewed Angular 21 solution with a clearer reactive form model

## Focus

- choosing the right form approach
- conditional validation
- cross-field validation
- submit state and server-failure messaging
- keeping the visible feature stable across starter and solution

## Run The Exercise

- Starter: `pnpm --filter forms-exercise-starter start`
- Solution: `pnpm --filter forms-exercise-solution start`
- Starter build check: `pnpm --filter forms-exercise-starter build`
- Solution build check: `pnpm --filter forms-exercise-solution build`

## Acceptance Criteria

- the UI stays runnable before and after the refactor
- the chosen form model makes conditional and cross-field validation easier to review
- submit-in-progress and server-failure states stay in the component
- the preview surface remains aligned between starter and solution
- the starter and solution stay easy to compare

## Validation Notes

This repository's root validator does not include this exercise pair yet. Use the package build commands above to validate it until phase 2 runnable-workspace validation is expanded.