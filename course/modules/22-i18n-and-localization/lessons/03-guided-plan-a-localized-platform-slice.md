# Guided: Plan A Localized Platform Slice

## Context

The Phase 4 platform app now has enough route, SSR, auth, and delivery context that localization can be planned against a real surface. The goal is not to translate every future feature. The goal is to make localization ownership visible and teachable.

## Objective

Guide learners toward a small localization plan that covers translated UI, metadata, formatting, and locale selection for the future platform app.

## Core Idea

The localized slice should answer a short list of questions:

- Which route surfaces must localize first?
- Which text belongs to extracted or shared UI messages?
- Which content is runtime-driven?
- How do formatting rules change with locale?
- How is locale chosen, persisted, and kept compatible with routing or SSR?

Keeping the slice narrow matters. One catalog route, one detail route, one localized navigation set, and one locale-aware formatting surface are enough to teach the important decisions. The learner does not need every language, every region, or every translation management workflow to understand Angular localization boundaries.

## Example

For the platform app, a small first slice could localize catalog navigation, route titles, a detail heading, and price or date formatting. Locale choice could be driven by a route segment or an initial server-aware default, while a browser preference refines later sessions in a way that stays compatible with SSR.

## Mistakes To Avoid

- Turning the first localization slice into a full globalization program.
- Forgetting that route metadata and navigation labels are user-facing content too.
- Persisting locale in the browser without defining how server rendering or routing should react.

## Review Prompt

What is the smallest localized Angular slice that still proves the app can handle translated UI, locale-aware formatting, and stable locale ownership?