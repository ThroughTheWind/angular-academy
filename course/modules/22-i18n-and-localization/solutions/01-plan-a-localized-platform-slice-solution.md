# Solution: Plan A Localized Platform Slice

## Recommended Structure

Start with one localized navigation surface, one localized route title path, one locale-aware formatting example, and one explicit locale-selection rule.

- Localize shared navigation and shell text through a structured message workflow.
- Localize at least one catalog or detail route title and description.
- Format one visible currency, number, or date using the active locale.
- Treat runtime catalog content as a separate ownership path from shared UI messages.
- Define locale choice through a route, server default, or other explicit boundary before adding browser persistence.

## Why This Shape Works

This plan proves the app can localize the major user-facing surfaces instead of only translating one body paragraph. It is small enough to implement cleanly, but it still teaches the important Angular questions:

- what should be extracted or shared as application messages
- what stays runtime-driven
- how formatting depends on locale
- how locale choice interacts with routing and rendering

Starting with explicit locale ownership before browser persistence is especially important on an SSR-capable app. It reduces the chance of server-rendered output and hydrated client state disagreeing about the current language.

## Angular-Specific Decisions

- Angular's built-in i18n workflow is a strong fit for shared shell text, navigation, and route metadata when those messages are known at build time.
- Runtime content can remain dynamic if its localization source is still explicit.
- Locale-aware formatting needs an intentional current-locale input rather than an implicit default.
- Locale persistence belongs behind a boundary that respects route and SSR ownership.

## Alternative Valid Choices

A localized route segment, a server-provided locale default, or a browser preference can each participate in locale choice if the team explains precedence clearly. The important part is not the exact mechanism. It is the ownership model and the avoidance of silent mismatches.

## Review Checklist

- Does the plan localize metadata and navigation as well as visible text?
- Is there a clear boundary between shared UI messages and runtime content?
- Are formatting rules locale-aware?
- Can a contributor explain how locale is chosen and persisted?