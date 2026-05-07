# Guided Refactor Into A Service

## Context

Dependency injection becomes useful when a component is doing too much state coordination, data shaping, or side-effect management to remain a clear UI owner.

## Objective

Walk through a refactor that keeps UI decisions in the component while moving reusable or stateful feature logic into an injected service.

## Core Idea

The goal of a service refactor is clearer ownership. Components should remain responsible for view composition, user interaction wiring, and translating service state into UI. Services should own reusable feature logic, shared state, or interactions with external boundaries. If the split does not improve ownership, it is probably the wrong split.

## Example

Imagine a dashboard component that:

- stores filter state
- calculates derived summary counts
- persists the active filter between visits
- exposes the same filtered list to two child components

One refactor path is:

- keep template event wiring and local display toggles in the component
- move filter state and derived summaries into a service
- let the service expose the data needed by the component

The component becomes easier to scan because it is no longer pretending to be both a view and a feature-state owner.

## Mistakes To Avoid

- Moving every method into a service without deciding which owner makes sense.
- Letting the service reach into DOM or purely presentational concerns.
- Refactoring state into a service but still duplicating the same logic in the component.

## Review Prompt

When you refactor component logic into a service, which responsibilities should the component still keep so the feature remains understandable?