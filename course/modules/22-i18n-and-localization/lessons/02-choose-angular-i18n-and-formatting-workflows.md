# Choose Angular I18n And Formatting Workflows

## Context

Angular offers built-in i18n support, but teams also mix in runtime localization libraries, CMS-driven copy, and API-provided translated content. The hard part is not finding a tool. The hard part is choosing a workflow that matches the app's delivery model.

## Objective

Show how to choose between Angular's built-in i18n workflow and narrower runtime localization approaches with explicit tradeoffs.

## Core Idea

Angular's built-in i18n flow works well when templates and shared UI text need extraction, translation, and locale-specific builds or deployment variants. It gives the app a structured message workflow. Runtime localization approaches can still matter when content is highly dynamic, server-driven, or not known at build time.

The important decision is to explain which text comes from extracted application messages, which comes from runtime content, and which formatting rules depend on the active locale. Dates, numbers, and currencies should not rely on one implicit locale. They need an explicit current-locale input so the feature behaves consistently across routes and rendering environments.

Metadata and navigation also belong in the localization plan. If route titles, descriptions, and primary navigation remain single-locale while only component body text changes, the app is not truly localized from a user perspective.

## Example

The platform app might use Angular's built-in i18n workflow for shared UI chrome, navigation, and route metadata while relying on runtime data for catalog content returned by the backend. The active locale then drives both extracted UI copy and formatted prices or dates on the detail route.

## Mistakes To Avoid

- Choosing a localization tool without defining which content is static, shared, or runtime-driven.
- Formatting dates, numbers, or currencies with an implicit default locale.
- Treating metadata and navigation localization as optional after body-text translation is done.

## Review Prompt

When would Angular's built-in i18n workflow be the right primary choice, and what content might still need a runtime localization path?