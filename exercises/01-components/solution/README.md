# Components Exercise Solution

This is the reviewed Angular 21 solution for the first components exercise.

## Implemented Structure

- the root component owns task data and filter state
- `task-filter-bar` owns filter button rendering and emits filter changes
- `task-card` owns card presentation and emits task-toggle requests

## Why This Shape

- the parent keeps orchestration responsibility
- the filter bar is reusable enough within the feature to justify extraction
- the task card becomes easier to read and style once the markup is isolated
- the exercise demonstrates modern standalone components with inputs and outputs without introducing unnecessary services

## Commands

- Start: `pnpm start`
- Build: `pnpm build`

## Review Questions

- Which boundary reduced cognitive load the most?
- Which piece intentionally stayed in the root component, and why?
