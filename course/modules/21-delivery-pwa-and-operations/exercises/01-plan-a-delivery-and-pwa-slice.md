# Exercise: Plan A Delivery And PWA Slice

## Scenario

The future Phase 4 platform app is ready for its first delivery-focused planning pass. It has public catalog routes, a protected account route, SSR-sensitive rendering boundaries, and a planned auth flow. You need to define a delivery slice that teaches Angular release and caching tradeoffs without inventing a full operations platform.

## Target Outcome

Produce a short delivery plan that a contributor could later implement on the platform app with clear cache, update, and configuration ownership.

## Constraints

- Do not enable service worker or PWA behavior unless you can explain the user benefit and the update story.
- Keep protected or permission-sensitive data out of broad cache rules.
- Treat client-side configuration as public information, not as secret storage.
- Keep the operational slice small enough that it still teaches Angular delivery instead of general infrastructure management.

## Deliverable

Write a plan that covers:

- whether service worker support is in or out for the first delivery slice
- which routes, assets, or data paths may be cached and which must stay fresh
- what public runtime configuration the browser needs
- how update discovery and refresh should work
- which smoke checks define a safe release for this teaching surface

## Acceptance Criteria

- The plan names at least one route-level caching decision and explains it.
- The plan justifies whether service worker support is included now or deferred.
- The plan keeps private or auth-sensitive data out of naive broad caching.
- The plan distinguishes public configuration from secrets or server-only logic.
- The plan identifies a small release smoke path that covers both public and protected behavior.

## Common Pitfall

Do not call the app operationally ready just because Angular can generate a PWA scaffold. If your plan does not explain stale-data risk or update behavior, the operational boundary is still missing.

## Manual Verification

If this plan were implemented, you should be able to manually verify:

- the chosen cache strategy behaves differently where route needs differ
- a deployment update has a defined user-visible outcome
- public configuration is observable in the browser while secrets remain absent
- the release smoke path covers the catalog route plus one auth-aware route