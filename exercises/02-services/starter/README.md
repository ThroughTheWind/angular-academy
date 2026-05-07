# Services Exercise Starter

This is the learner-facing Angular 21 starter project for the services and dependency-injection exercise.

## Exercise Brief

The application already has a small component tree, but the root component still owns too much feature state.

Refactor it so that:

1. filter state, derived summary state, and persistence move into a feature service
2. the service is provided at a scope you can justify
3. the root component keeps layout composition and direct event wiring
4. the visible feature set and data shape stay stable
5. child components stay easy to compare with the starter

## What To Keep

- the same visible feature set
- the same support-ticket data shape unless a tiny cleanup makes the boundary clearer
- Angular 21 standalone patterns

## What To Avoid

- turning the service into a generic utility bucket
- moving presentation-only concerns into the service
- adding routing, HTTP, or form complexity that belongs to later exercises

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
