# Forms Exercise Starter

This is the learner-facing Angular 21 starter project for the forms exercise.

## Exercise Brief

The application already renders a working release-request form, but it has outgrown the simple template-driven approach used to start it.

Refactor it so that:

1. the form model matches the feature's real complexity
2. conditional validation and cross-field validation become easier to reason about
3. submit-in-progress and server-failure states stay visible in the component
4. the preview surface and visible feature set remain stable

## What To Keep

- the same release-request feature
- the same preview surface unless a tiny improvement makes comparison clearer
- Angular 21 standalone patterns

## What To Avoid

- moving submission or business-rule state into the form definition itself
- using a heavier form approach without making the structure clearer
- treating server failures like ordinary field-level validation errors

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
