# 01 Components Exercise Set

This is the first runnable hands-on Angular exercise set for the beginner path.

## Goal

Take a working but overcrowded Angular view and refactor it into a clearer component tree.

The starter intentionally keeps filtering, card markup, and action handling in one root component. The learner's job is to introduce better component boundaries without inventing unnecessary architecture.

## Structure

- `starter/` contains the learner-facing Angular 21 project
- `solution/` contains a reviewed Angular 21 solution with extracted components

## Focus

- component boundaries
- templates and bindings
- inputs and outputs
- basic styling responsibilities

## Run The Exercise

- Starter: `pnpm --filter components-exercise-starter start`
- Solution: `pnpm --filter components-exercise-solution start`
- Starter build check: `pnpm --filter components-exercise-starter build`
- Solution build check: `pnpm --filter components-exercise-solution build`

## Acceptance Criteria

- the UI stays runnable before and after refactoring
- the solution extracts at least a filter-bar component and a task-card component
- parent orchestration stays in the root component
- child components receive data through inputs and report interactions through outputs
- styling responsibility stays understandable after the split

## Validation Notes

This repository's root validator currently checks course-module completeness, not Angular exercise builds. Use the package build commands above to validate this exercise pair until workspace validation is expanded.