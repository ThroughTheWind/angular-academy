# Solution: Plan An SSR Boundary

## Recommended Approach

Choose one route with a clear public purpose, then decide what the server should own, what the browser should own, and what state must cross the boundary deliberately. The first SSR slice should make those responsibilities more visible, not bury them under framework setup.

## Why This Structure Works

SSR and hydration are easiest to reason about when the route boundary stays small and explicit. A focused plan lets the learner explain why the route benefits from server output, what browser-only logic must be guarded, and where hydration might diverge if the two sides assume different initial state.

That keeps the learning slice honest. Rather than treating SSR as an all-or-nothing app mode, the reviewer can tie rendering decisions to one route's needs and reject broader expansion that would dilute the lesson.

## Alternative Valid Choices

Depending on the app, a valid first slice could focus more on a public listing route, more on a metadata-heavy detail route, or more on a hybrid route that mixes server-rendered content with browser-only interaction. The important rule is choosing the route that makes the boundaries easiest to explain and debug.

## Angular-Specific Judgment

Angular SSR becomes teachable when the server and browser each have visible responsibilities. Good plans make rendering mode, transfer state, and hydration risk explicit so the learner can debug real platform behavior instead of memorizing infrastructure steps.

The runnable follow-up for this plan now lives at [exercises/09-ssr/README.md](../../../../exercises/09-ssr/README.md).