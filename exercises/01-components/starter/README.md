# Components Exercise Starter

This is the learner-facing Angular 21 starter project for the first components exercise.

## Exercise Brief

The application already runs, but it keeps too much responsibility inside the root component.

Refactor it so that:

1. filtering UI moves into a dedicated standalone component
2. each task card moves into a dedicated standalone component
3. the root component remains responsible for task state and orchestration
4. child components receive data through inputs and report actions through outputs
5. the UI stays visually coherent after the split

## What To Keep

- the same visible feature set
- the same data shape unless you have a strong reason to improve it
- Angular 21 standalone patterns

## What To Avoid

- adding services, routing, or global state
- introducing shared abstractions that only one feature uses
- moving styling responsibility into TypeScript

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
