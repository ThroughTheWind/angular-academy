# Shape The Bundle And Defer Work

## Context

Not every performance improvement comes from faster change detection. Sometimes the route ships too much code, initializes too much work eagerly, or renders secondary UI that the user does not need yet.

## Objective

Teach learners to use route splitting, deferred rendering, and bundle-aware design where those choices attack the measured bottleneck directly.

## Core Idea

Bundle shaping is about deciding what the user needs now versus later. Lazy-loaded routes, deferred detail views, and feature splitting help when the main problem is initial cost rather than steady-state interaction cost. Angular-specific tools such as route-level lazy loading and deferred rendering are valuable because they let the app preserve features without forcing every feature into the first load.

The important rule is still evidence. Deferring a detail drawer is useful only if its code and setup materially affect the initial route. Lazy loading can simplify or complicate code ownership depending on the feature boundary. Performance work remains an engineering tradeoff, not a checklist of things to always do.

## Example

If the Phase 3 dashboard eagerly loads detail-pane logic, chart formatting helpers, and auxiliary reporting code on the first visit, the route may feel heavy before the user interacts with anything. A better plan might lazy-load secondary pieces or defer detail rendering until the user selects a row, while leaving fast local interactions alone.

## Mistakes To Avoid

- Deferring work that the user needs immediately and then calling the slower experience an optimization.
- Splitting code so aggressively that the feature boundary becomes harder to maintain.
- Ignoring reactive churn because route-level lazy loading was easier to discuss.

## Review Prompt

What evidence tells you a route should ship less code up front instead of merely doing less work after it is open?