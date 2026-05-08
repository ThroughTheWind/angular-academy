# SSR Exercise Starter

This starter workspace introduces Angular SSR on a deliberately small route surface. The app is already runnable, but the browser-only note on the detail page still reads local storage during the first render, which is the bug you are meant to diagnose and repair.

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- SSR smoke review: `pnpm test:e2e`

## Starter State

- the workspace is scaffolded with Angular 21 SSR and hydration enabled
- `/catalog` is the stable public index route used to compare prerendering choices
- `/catalog/:slug` is the focused server-rendered route where transfer state and hydration boundaries matter
- `/account` is the client-only comparison route for browser-heavy behavior
- one routed smoke check passes, while the higher-value SSR and hydration assertions are intentionally skipped for the learner to replace