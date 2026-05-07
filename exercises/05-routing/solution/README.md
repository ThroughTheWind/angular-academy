# Routing Exercise Solution

This is the reviewed Angular 21 solution for the routing exercise.

## Why This Solution Works

1. request routes now live under a shared feature branch instead of scattered top-level paths
2. edit access is decided before activation by a guard instead of after the component renders
3. request data is prepared by a resolver when the detail or edit screen needs it immediately
4. screen-specific UI behavior stays in the routed components

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
