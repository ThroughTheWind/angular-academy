# Services Exercise Solution

This is the reviewed Angular 21 solution for the services and dependency-injection exercise.

## Why This Solution Works

1. a feature-scoped service owns filter state, selection, derived summary data, and persistence
2. the root component still composes the screen and wires user events intentionally
3. child components stay presentational, so the starter and solution remain easy to compare
4. the service uses current Angular state primitives without introducing unrelated architectural layers

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
