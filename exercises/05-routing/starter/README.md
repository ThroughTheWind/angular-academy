# Routing Exercise Starter

This is the learner-facing Angular 21 starter project for the routing exercise.

## Exercise Brief

The application already navigates between screens, but the route tree grew organically. Access checks live inside routed components, related routes are scattered, and route-param data loading repeats itself.

Refactor it so that:

1. the route structure follows the feature model instead of growing as unrelated top-level paths
2. navigation access decisions move into a guard
3. route-readiness data moves into a resolver when appropriate
4. screen-specific UI behavior stays in routed components

## What To Keep

- the same operations-workspace feature
- the same visible screens and access toggle
- Angular 21 standalone patterns

## What To Avoid

- moving presentation concerns into guards or resolvers
- introducing deep nesting that does not reflect a real feature hierarchy
- hiding route ownership behind abstractions that do not clarify the navigation model

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
