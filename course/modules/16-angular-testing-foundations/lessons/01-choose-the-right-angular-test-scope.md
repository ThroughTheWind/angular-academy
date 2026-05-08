# Choose The Right Angular Test Scope

## Context

Angular features can be tested at several layers: isolated service logic, component rendering, routed integration, HTTP collaboration, and later end-to-end user journeys. The hard part is not writing one more spec. The hard part is choosing the layer that answers the real question with the least noise.

## Objective

Teach testing scope as a feature-boundary decision so the learner can defend why a behavior should be tested in one layer instead of three.

## Core Idea

Each test layer answers a different question. A unit test asks whether a small piece of logic behaves correctly in isolation. A component test asks whether the component renders, reacts to inputs, and emits outputs correctly. A broader integration test asks whether routing, data access, and feature-owned state collaborate correctly. Good Angular testing starts by asking which boundary owns the behavior under review.

This matters because duplicate confidence is expensive. If a guard decision can be proven at the router or feature boundary, it does not also need to be restated as several unrelated component tests. If a data mapper is pure logic, it does not need a full routed test harness. Test scope should follow ownership, not anxiety.

## Example

A Phase 2 request editor has validation logic, a route guard, a resolver-backed detail route, and an HTTP bootstrap service. The guard decision belongs near routing. The data-mapping rules belong in smaller logic tests. The component itself should only prove the UI behaviors it truly owns, such as rendering validation state or reacting to a saved request model.

## Mistakes To Avoid

- Repeating the same assertion at unit, component, and routed levels because more tests feel safer.
- Treating every bug as evidence that the whole feature needs end-to-end coverage.
- Writing a large TestBed setup before naming the question the test is supposed to answer.

## Review Prompt

When a routed feature fails, what clues tell you the next missing test belongs at the logic boundary, the component boundary, or the router and integration boundary?