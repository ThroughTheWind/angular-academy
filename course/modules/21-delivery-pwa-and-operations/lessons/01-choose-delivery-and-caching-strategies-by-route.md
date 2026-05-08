# Choose Delivery And Caching Strategies By Route

## Context

Angular delivery decisions change how the app behaves for users long after the build step finishes. Teams often enable a service worker or broad caching policy because it sounds production-ready, then discover stale data, broken auth flows, or update behavior no one can explain.

## Objective

Teach learners to choose delivery and caching behavior based on route needs instead of on generic PWA enthusiasm.

## Core Idea

Delivery choices should start from route behavior. Public catalog routes, authenticated account routes, and SSR-sensitive detail pages do not all deserve the same cache or update strategy. A service worker can improve repeat-visit performance, installability, and limited offline resilience, but it also introduces versioning, invalidation, and stale-data risks.

Angular service worker support is most useful when the team can explain what should be cached, what should be refreshed, and how users learn about updates. If those answers are unclear, enabling PWA features just because the framework supports them adds operational complexity without a teaching win.

Public shell assets and stable catalog resources may be sensible cache candidates. Authenticated account data, permission-sensitive responses, or rapidly changing operational content usually need stricter freshness rules. Delivery strategy is therefore a route boundary decision, not a global checkbox.

## Example

For the future platform app, the catalog shell and some static assets may justify cache-first or prefetch-like behavior, while `/account` should avoid broad offline caching of private data. If the app adds installability or a service worker later, the course should also explain how users receive updates and how stale authenticated views are prevented.

## Mistakes To Avoid

- Enabling PWA support without a clear cache invalidation story.
- Applying the same caching rule to public and authenticated routes.
- Calling a service worker a performance improvement before measuring the actual bottleneck.

## Review Prompt

Why might a public catalog route and a protected account route need different delivery and caching strategies even when they live in the same Angular app?