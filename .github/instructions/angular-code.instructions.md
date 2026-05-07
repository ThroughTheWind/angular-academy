---
description: "Use when creating or editing Angular code, code snippets, starter projects, solutions, or Angular-focused lesson examples in this repository."
---

# Angular Code Instructions

## Versioning

- Target Angular 21 by default.
- Prefer APIs and patterns that are current in Angular 21.
- If demonstrating deprecated or legacy patterns, label them clearly and explain the migration path.

## Defaults

- Prefer standalone components and route configuration.
- Use strict TypeScript and readable names.
- Prefer signals for local synchronous reactive state when they simplify the model.
- Use RxJS where streams, async composition, cancellation, or event coordination are the better fit.
- Explain the signals versus RxJS boundary explicitly when both are present.

## Required Topic Awareness

- Components, templates, bindings, inputs and outputs, styling, dependency injection, routing, forms, change detection, RxJS, signals, SSR, hydration, testing, accessibility, and performance are part of the expected Angular surface.
- Do not present a code example as complete if it hides one of the critical concerns relevant to the lesson.

## Example Quality

- Keep examples small enough to teach one idea clearly.
- Keep production-facing examples realistic enough to survive later expansion into runnable apps.
- Avoid placeholder names like `foo`, `bar`, and `dataService` when a domain term would be clearer.
- Make performance-sensitive choices visible in examples that iterate, render frequently, or compose async data.