# Choose CSR, Prerender, Or SSR By Tradeoff

## Context

Angular can render the same feature in several ways, but the decision only matters if it changes deployment behavior, user experience, SEO, or feature complexity. Treating SSR as automatically better or CSR as automatically simpler hides the real tradeoffs.

## Objective

Teach learners to choose CSR, prerendering, or SSR based on route behavior and platform constraints instead of on framework branding.

## Core Idea

CSR works well when the route is highly browser-driven and does not need server-generated output for first load or indexing. Prerendering works well when content is stable enough to generate ahead of time. SSR works well when the route needs server-generated output on demand, request-aware rendering, or stronger first-response behavior while still hydrating into a client application afterward.

The useful question is what the route needs, not what Angular can do. A catalog listing, a stable marketing-like index, and an authenticated dashboard do not necessarily need the same rendering strategy. Strong SSR teaching starts by naming those differences.

## Example

A product catalog index might be a good prerender or SSR candidate because indexability and first response matter. An account settings page with browser-only persistence and authenticated client behavior may still need SSR-safe routing and metadata decisions, but it does not automatically justify the same rendering strategy as a public content page.

## Mistakes To Avoid

- Treating SSR as a universal upgrade for every route.
- Confusing prerendering with dynamic server rendering.
- Choosing a rendering mode before naming what the route actually needs.

## Review Prompt

If a public listing route and a browser-heavy account route live in the same app, what clues tell you they should not automatically share the same rendering strategy?