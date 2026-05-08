# Design Localizable Feature Boundaries

## Context

Localization failures usually begin long before translation files exist. Teams hard-code English copy into templates, build messages by string concatenation, and forget that metadata, navigation, and formatting rules also carry locale assumptions.

## Objective

Teach learners to make Angular features localizable before the app requires a disruptive rewrite.

## Core Idea

Localization is broader than translating visible body text. A localizable feature has clear ownership for headings, action labels, validation messages, route metadata, navigation labels, and locale-sensitive values such as dates, numbers, and currencies. If these concerns are embedded ad hoc inside components, localization becomes expensive later.

Angular feature design should therefore avoid string assembly that breaks translation, hard-coded locale assumptions, and metadata ownership that only exists for the default language. A component should express message intent clearly, while route or app-shell layers should own localized titles, navigation, and other shared labels.

Locale choice also needs a boundary. The initial locale may come from routing, server response, or deployment defaults. Browser-only persistence can refine that experience, but it should not silently override route or rendering expectations in a way that creates SSR or hydration mismatches.

## Example

In the future platform app, catalog headings, empty states, and detail metadata all need locale ownership. Product prices and release dates must format according to the current locale rather than an implicit default. If the user chooses a preferred locale in the browser, that preference should be applied deliberately instead of quietly conflicting with the route or server-selected locale.

## Mistakes To Avoid

- Hard-coding user-facing strings directly into feature logic with no localization plan.
- Translating visible copy while leaving metadata and navigation labels in one default language.
- Letting browser-only locale persistence silently disagree with the rendered route locale.

## Review Prompt

Which parts of a routed Angular feature need localization ownership besides the obvious visible text in the main template?