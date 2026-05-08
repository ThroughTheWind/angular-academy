# 21 Delivery, PWA, And Operations

This module treats Angular delivery as part of application behavior, not as something that begins only after the code compiles. The learner should be able to explain which delivery choices affect routing, caching, update flow, and runtime configuration, and when PWA features are worth their operational cost.

## Focus

- delivery strategy across public and authenticated routes
- service worker and PWA tradeoffs
- caching boundaries and update behavior
- environment files, runtime config, and secret ownership
- release readiness and operational handoff for a teachable Angular app

## Lessons

- `01-choose-delivery-and-caching-strategies-by-route.md`
- `02-environment-config-updates-and-release-readiness.md`
- `03-guided-plan-a-platform-delivery-slice.md`

## Exercise

Plan the first delivery slice for the future platform app. Decide whether service worker support is justified, which assets or routes may be cached, how updates reach the user, what public runtime configuration the browser actually needs, and what smoke checks define a safe release.

## Shared Surface

Use [apps/phase-4-platform/README.md](../../../apps/phase-4-platform/README.md) as the future runnable destination for this module. Its public catalog routes, auth-aware account route, and SSR-sensitive delivery surface make it a credible place to teach caching, runtime config, and release-flow decisions without inventing a separate deployment-only example.

## Completion Checklist

See `notes/completion-checklist.md` before moving into i18n and localization.

## Exit Criteria

The learner can explain why delivery choices belong to Angular feature ownership, can decide whether service worker support helps or hurts the current app slice, can separate public runtime configuration from secrets, and can define a release-ready smoke path without pretending the course sample is a full production platform.