# HTTP Exercise Starter

This is the learner-facing Angular 21 starter project for the HTTP and data-access exercise.

## Exercise Brief

The application already renders a support queue, but the root component owns the HTTP call, API-field mapping, and load/error state all at once.

Refactor it so that:

1. the HTTP request and API-to-UI mapping move into a data-access service
2. transport details stop leaking into the component implementation
3. screen-specific loading and error wording stay close to the component
4. the visible feature set and data shape stay stable for the child components

## What To Keep

- the same support-queue feature
- the same presentational component tree unless a tiny improvement makes comparison clearer
- Angular 21 standalone patterns

## What To Avoid

- hiding screen-specific UI state inside the data-access service
- introducing advanced RxJS patterns before the ownership split is clear
- changing the API shape only to avoid doing the mapping work

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
