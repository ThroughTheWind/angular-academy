# 22 I18n And Localization

This module treats localization as part of Angular feature design, not as a final translation pass. The learner should be able to explain how text, metadata, navigation, formatting, and locale selection become localizable before the app hard-codes one language and one regional assumption into every feature.

## Focus

- localizable text and template ownership
- route-level metadata and navigation localization
- locale-aware dates, numbers, and currency formatting
- Angular i18n workflow versus narrower runtime localization choices
- locale selection, persistence, and browser-server boundaries

## Lessons

- `01-design-localizable-feature-boundaries.md`
- `02-choose-angular-i18n-and-formatting-workflows.md`
- `03-guided-plan-a-localized-platform-slice.md`

## Exercise

Plan the first localized slice for the future platform app. Define which catalog and account surfaces need translated UI, which metadata and navigation labels need locale ownership, how locale-aware formatting should work, and how the app should choose or persist locale without silently breaking SSR or routing expectations.

## Shared Surface

Use [apps/phase-4-platform/README.md](../../../apps/phase-4-platform/README.md) as the future runnable destination for this module. Its public catalog, detail route, and auth-aware account route provide enough surface to teach translated copy, metadata ownership, locale-aware formatting, and locale persistence without inventing a separate example app.

## Completion Checklist

See `notes/completion-checklist.md` before moving into the senior-level architecture modules.

## Exit Criteria

The learner can explain how Angular features become localizable before implementation drift sets in, can choose an i18n workflow with explicit tradeoffs, can localize metadata and formatting as well as visible text, and can keep locale selection compatible with route and rendering boundaries.