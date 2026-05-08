# Exercise: Plan A Localized Platform Slice

## Scenario

The future Phase 4 platform app needs its first localization-ready feature plan. The app includes a public catalog, a detail route, and an auth-aware account route. You need to define a small localization slice that teaches Angular i18n and locale ownership without pretending the course is shipping a worldwide enterprise product.

## Target Outcome

Produce a short localization plan that a contributor could later implement on the platform app with clear message, formatting, metadata, and locale-selection ownership.

## Constraints

- Do not limit localization to visible body text alone.
- Distinguish extracted or shared UI messages from runtime-driven content.
- Make dates, numbers, or currencies explicitly locale-aware when the feature claims localized support.
- Keep locale persistence compatible with routing and SSR expectations.

## Deliverable

Write a plan that covers:

- which route surfaces are localized first
- which text belongs to shared UI messages versus runtime content
- which metadata and navigation labels require locale ownership
- which values need locale-aware formatting
- how locale is selected and optionally persisted without causing rendering mismatches

## Acceptance Criteria

- The plan includes localization ownership for at least one route title or metadata surface.
- The plan distinguishes shared UI text from runtime content.
- The plan includes at least one locale-aware formatting concern.
- The plan explains how locale is selected and how browser persistence interacts with route or server expectations.
- The plan stays narrow enough that a contributor could implement it as the first real localization slice.

## Common Pitfall

Do not treat localization as a translation-file checkbox. If your plan leaves metadata, formatting, or locale selection undefined, the app still is not ready for localized delivery.

## Manual Verification

If this plan were implemented, you should be able to manually verify:

- the chosen route surfaces show localized UI and metadata
- dates, numbers, or currency values change with locale intentionally
- locale changes do not silently break routing or server-rendered output
- browser-persisted locale preferences remain consistent with the app's chosen locale ownership model