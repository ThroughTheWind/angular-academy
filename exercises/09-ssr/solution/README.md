# SSR Exercise Solution

This reviewed workspace keeps the same route surface as the starter, but moves the browser-only note behind a post-hydration boundary. The detail route still server-renders its core content, while saved browser state appears only after Angular hydrates safely.

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- SSR review suite: `pnpm test:e2e`

## Solution State

- the workspace stays scaffolded with Angular 21 SSR and hydration enabled
- `/catalog` still acts as the stable prerendered comparison route
- `/catalog/:slug` keeps server-rendered content and leaves the saved browser note out of the server HTML
- `/account` remains the client-only comparison route for browser-heavy behavior
- the Playwright suite now proves the server HTML boundary and the hydrated browser-state recovery path