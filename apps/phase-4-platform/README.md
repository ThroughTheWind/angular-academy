# Phase 4 Platform App Scope

This is the planned Phase 4 Angular 21 platform application slice for SSR, hydration, accessibility, delivery, and production-facing platform concerns. It is not scaffolded yet. This README defines the intended teaching surface so the Phase 4 modules can accumulate against one future runnable app.

The first runnable precursor for this app now lives at [exercises/09-ssr/README.md](../../exercises/09-ssr/README.md). That exercise isolates the initial catalog, detail, and browser-boundary slice before the broader platform app is scaffolded.

## Teaching Goals

- compare CSR, prerendering, and SSR decisions using one real route surface
- make browser-server boundaries explicit instead of hiding them behind generic Angular abstractions
- expose hydration-sensitive UI so learners can diagnose mismatches instead of talking about hydration only in theory
- keep accessibility, auth, and delivery concerns attached to real page flows rather than to isolated notes
- create a platform-facing app slice that later testing and release-confidence work can target cleanly

## Linked Modules

- `18-accessibility-and-ux-quality`
- `19-ssr-prerender-and-hydration`
- `20-auth-and-application-security`
- `21-delivery-pwa-and-operations`
- `22-i18n-and-localization`

## Proposed Route Shape

- `/catalog` for an indexable, search-friendly listing surface
- `/catalog/:slug` for a detail route with SEO and hydration-sensitive content
- `/account` for an auth-aware surface with browser-only concerns that must not leak into server rendering
- one shared shell that makes navigation, metadata, and accessibility quality visible across routes

## Included Features

- a listing page that can compare prerendering and dynamic SSR tradeoffs
- a detail route that uses server-loaded content plus client-side interaction after hydration
- one browser-only feature such as saved preferences or local draft state that must respect server boundaries
- one metadata and title-management surface that makes SEO ownership explicit
- one hydration-sensitive interaction or deferred block that can fail in visible ways if boundaries are unclear
- one auth-aware route where redirects and protected content make server and browser responsibilities visible

## SSR And Browser-Server Boundaries

- use Angular SSR as the base rendering model when this app is scaffolded
- make it explicit which logic can run on the server, which logic must wait for the browser, and which data can be transferred across the boundary
- include at least one route where transfer state or equivalent cached bootstrap behavior matters to perceived correctness or speed
- keep browser globals, client-only persistence, and imperative DOM assumptions out of shared rendering paths unless they are intentionally guarded

## Accessibility And Quality Review Surface

- the main navigation and route transitions should be suitable for accessibility review work from module `18`
- SSR and hydration behavior should not degrade semantic structure or focus flow silently
- the app should provide enough production-facing realism that release-confidence and smoke testing can later target it without inventing unrelated complexity

## Acceptance Checks

Use [docs/PRODUCTION_ACCEPTANCE_CHECKS.md](../../docs/PRODUCTION_ACCEPTANCE_CHECKS.md) as the review baseline for this planned app once scaffolding begins. Apply it with special attention to:

- route-level rendering choices and browser-only boundary checks
- focus movement and semantic consistency across server-rendered and hydrated route transitions
- performance and bundle decisions that stay proportionate to the actual route bottleneck
- localization-sensitive metadata, labels, and route content once module `22-i18n-and-localization` lands

## Scope Notes

This app should stay focused on platform-facing Angular concerns. It should not absorb every advanced topic in the repository. State-management experiments, enterprise architecture tradeoffs, and capstone-level complexity belong to later phases unless they are required only as narrow support for this surface.

## Scaffold Readiness Criteria

Do not scaffold this app until all of the following are true:

- module `19-ssr-prerender-and-hydration` has enough concrete guidance to shape route and data boundaries
- the repository has explicit acceptance checks for SSR, accessibility, and production-facing review concerns
- the planned routes and browser-only surfaces are stable enough that the first scaffold will not be thrown away immediately
- the team can explain which parts of the app exist to teach SSR and hydration and which parts exist only to support that goal

## Follow-up Tasks

- decide whether the index route should be fully prerendered, SSR-only, or support both for comparison
- define one server-loaded data contract and one browser-only persistence concern
- decide which route should intentionally expose a hydration-sensitive interaction for debugging exercises
- add the runnable app once the Phase 4 modules and acceptance checks are strong enough to justify it