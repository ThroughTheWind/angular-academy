# Phase 4 Platform App

This is the Phase 4 Angular 21 checkpoint application for the production-facing platform slice of the course.

## Teaching Goals

- compare prerendered, server-rendered, and client-rendered routes on one shared shell
- keep browser-only session and preference state behind explicit SSR-safe boundaries
- make route-level metadata, runtime config, and locale-aware formatting visible in a real app surface
- give later platform modules one runnable target for accessibility, auth, delivery, and localization work

## Included Features

- a prerendered `/catalog` index route with localized labels, formatted prices, and delivery-surface runtime config
- a server-rendered `/catalog/:slug` detail route with transfer-state-backed data, title ownership, and a browser-only saved-note panel
- a client-rendered `/account` route that previews protected content through a browser-owned session toggle without pretending the client is the final authority
- a shared shell with skip navigation, locale selection, and session-state messaging suitable for accessibility review work

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
- Serve built SSR output: `pnpm serve:ssr`

## Scope Notes

This scaffold is intentionally smaller than a full product. It exists to make platform-facing Angular concerns teachable without burying them under unrelated architecture. The auth flow is a browser-side preview, not a full identity implementation, and the locale picker is a narrow runtime boundary rather than a complete Angular i18n pipeline.

Use [exercises/09-ssr/README.md](../../exercises/09-ssr/README.md) when you want the smaller isolated SSR lab first. Use this app when the Phase 4 modules need one shared runnable surface.

## Acceptance Checks

Use [docs/PRODUCTION_ACCEPTANCE_CHECKS.md](../../docs/PRODUCTION_ACCEPTANCE_CHECKS.md) as the review baseline for this app, with special attention to:

- route-level render choices across `/catalog`, `/catalog/:slug`, and `/account`
- browser-only session and saved-note state staying out of the shared server HTML
- focus, semantics, and route messaging in the shared shell
- localized labels, navigation, and formatting ownership on the catalog and account routes

## Follow-up Tasks

- add a real auth guard and interceptor slice once module `20-auth-and-application-security` moves from planning into runnable implementation work
- decide whether service worker support or caching headers belong in this sample before module `21-delivery-pwa-and-operations` grows deeper runtime behavior
- choose whether localization should stay runtime-driven here or gain an explicit Angular i18n extraction path for module `22-i18n-and-localization`
- add targeted smoke or end-to-end coverage once the broader Phase 4 review path is ready