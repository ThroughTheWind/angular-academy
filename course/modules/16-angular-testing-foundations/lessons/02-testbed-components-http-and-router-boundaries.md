# TestBed, Components, HTTP, And Router Boundaries

## Context

Once the learner knows which boundary to test, the next question is how much Angular infrastructure the test should bring in. TestBed is powerful, but it should support the question under test instead of becoming the feature under test.

## Objective

Teach how Angular-specific tools such as TestBed, HTTP testing helpers, and router-aware setups help target component and feature behavior cleanly.

## Core Idea

Use Angular testing tools where the feature behavior actually depends on Angular behavior. If the component reacts to injected collaborators, template bindings, route state, or HTTP-backed workflows, Angular-aware setup is justified. If the logic is pure data shaping, smaller direct tests are usually better.

That distinction also guides fake boundaries. HTTP concerns should be faked at the transport edge so feature tests can observe loading, success, and failure behavior without waiting on real services. Router setup should be present when navigation, guards, resolvers, or route params are the reason the behavior matters. Async and signal assertions should stay near the feature boundary that owns them, not drift into generic timing checks.

## Example

The Phase 2 CRUD app can test a resolver-backed detail route by proving the route receives the right model and the feature reacts correctly when loading fails. That does not require a real backend. It does require Angular-aware setup because the router, injected service, and component collaboration are the behavior under review.

## Mistakes To Avoid

- Pulling the whole application into TestBed because the feature uses Angular somewhere.
- Faking HTTP so early that the feature no longer proves its own loading and error behavior.
- Writing async assertions that only prove a timer passed instead of proving the actual feature outcome.

## Review Prompt

What evidence tells you a test needs Angular-aware setup, and what evidence tells you the current TestBed configuration is already broader than the feature question?