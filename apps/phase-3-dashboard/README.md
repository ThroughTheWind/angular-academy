# Phase 3 Dashboard Checkpoint Scope

This is the planned Phase 3 Angular 21 checkpoint application for reactivity, rendering, and performance. It is not scaffolded yet. This README defines the target teaching scope so module work and the shared debugging and profiling lab can accumulate against one future runnable surface.

## Teaching Goals

- connect lifecycle reasoning to routed feature behavior instead of treating hooks as isolated trivia
- make RxJS cancellation, refresh flow ownership, and async composition visible in one feature area
- use signals for local UI state and derived view state where they simplify rendering boundaries
- practice change-detection analysis before reaching for optimizations
- measure rendering cost, route teardown behavior, and bundle shape before and after focused refactors

## Linked Modules

- `10-lifecycle-and-debugging`
- `11-change-detection`
- `12-rxjs-foundations`
- `13-rxjs-advanced`
- `14-signals-and-rxjs-interop`
- `15-performance`

## Shared Lab Mapping

The shared [Phase 3 debugging and profiling lab](../../course/labs/03-debugging-and-profiling/README.md) should map onto this app one-to-one. The runnable surface should preserve the same investigative boundaries:

- filter toolbar to reproduce slow typing and cancellation pressure
- summary cards that should stay stable unless aggregate data actually changes
- results table with repeated rows that make identity tracking visible
- detail drawer or nested detail route that can expose setup and teardown mistakes
- status banner that can reveal stale UI state during refresh or navigation

## Proposed Route Shape

- `/dashboard` for the main analytics overview
- `/dashboard/:reportId` for a focused detail view that can render in a nested route or coordinated drawer
- an explicit filter and refresh state encoded at the feature boundary, not scattered across unrelated services

## Included Features

- overview screen with summary cards and a status banner
- filter toolbar with text search, state filters, and a refresh control
- results table with row selection and detail inspection
- live refresh or polling mode that later RxJS modules can refine with cancellation and teardown discipline
- one intentionally expensive template path that can be profiled and refactored during module 11 and module 15 work
- one derived-state path that can later move between RxJS and signals during module 14 tradeoff discussions

## State And Data Boundaries

- initial dashboard data can bootstrap from a simple HTTP read so the app has realistic async pressure without requiring full server complexity
- refresh streams, cancellation, and error recovery belong to feature-owned reactive flows, not to presentation components
- local UI concerns such as drawer visibility, selected row, and temporary filter state should stay close to the route boundary
- aggregate summary values should be derivable from a stable data source so rerender costs are measurable

## Performance And Profiling Checklist

Use [docs/PERFORMANCE_REVIEW_CHECKLIST.md](../../docs/PERFORMANCE_REVIEW_CHECKLIST.md) when the runnable app is scaffolded and as a review target while building modules `10` through `15`.

Apply that checklist with special attention to these dashboard-specific cases:

- reproduce a slow filter interaction and record the exact trigger path
- verify whether route teardown stops refresh or polling work cleanly
- identify which components rerender during a filter input change and why
- capture one bundle-shaping decision, such as lazy feature code or deferred detail rendering, once module `15-performance` lands

## Scope Notes

This checkpoint should stay focused on Phase 3 concerns. It should not become the repository's full production platform app. Authentication, SSR, localization, end-to-end automation, and delivery infrastructure belong to later phases unless they are needed only as narrow stubs for this surface.

## Scaffold Readiness Criteria

Do not scaffold this app until all of the following are true:

- the linked modules have enough content to justify the app's reactive and performance surface
- the shared lab scenarios can be represented as concrete, intentional feature behavior
- the initial profiling checklist can be exercised without inventing unrelated app complexity
- the route shape and data boundaries are stable enough that scaffolding will not be thrown away immediately

## Follow-up Tasks

- decide whether the detail view should be a nested route, a coordinated drawer, or both
- decide whether refresh uses polling, manual reload, or a mock live stream for the first scaffold
- define a small mock data contract that makes summary aggregation and row identity visible
- add the runnable app once modules `12` through `15` have enough teaching content to justify it