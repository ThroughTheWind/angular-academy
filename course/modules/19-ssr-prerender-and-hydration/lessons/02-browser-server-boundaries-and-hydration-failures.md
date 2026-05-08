# Browser-Server Boundaries And Hydration Failures

## Context

Hydration problems usually look confusing because the visible symptom appears in the browser even though the root cause often starts earlier, when server-rendered output and browser assumptions diverge.

## Objective

Teach how to identify browser-only logic, transfer-state seams, and hydration-sensitive UI before they collapse into vague SSR bugs.

## Core Idea

SSR only works well when the app clearly distinguishes what can run on the server, what must wait for the browser, and what state should cross the boundary deliberately. Browser globals, direct DOM assumptions, client-only persistence, and timing-sensitive conditional UI can all create hydration failures when they are allowed to leak into shared rendering logic.

Debugging gets easier when the boundary is explicit. Ask what the server rendered, what the browser expects on first load, what changed during hydration, and which feature assumption caused the disagreement. Transfer state and guarded browser-only behavior are useful because they reduce accidental duplication and prevent client-only logic from pretending it exists on the server.

## Example

A detail route may server-render a stable summary, then hydrate into a page that reveals browser-only saved preferences and deferred related content. If the page assumes browser storage during server render or if the hydrated UI inserts different initial structure than the server emitted, the route can fail or hydrate into inconsistent markup.

## Mistakes To Avoid

- Blaming hydration on Angular before checking browser-only assumptions in the feature.
- Accessing browser APIs directly in shared rendering logic.
- Letting transfer-state or cached bootstrap logic become invisible magic instead of an explicit boundary.

## Review Prompt

When a server-rendered route behaves differently after hydration, what evidence would tell you whether the failure belongs to browser-only logic, state transfer, or mismatched initial UI?