# Providing Services And Scopes

## Context

After learners understand why services exist, the next common failure is providing them in the wrong place and then being surprised by shared state or duplicated instances.

## Objective

Teach how provider scope affects service lifetime and how to reason about where a service should be provided.

## Core Idea

Where a service is provided determines who shares it and how long it lives. An application-wide service is useful when state or behavior should be shared broadly. A feature- or component-scoped service is useful when state should be isolated. Scope is not a syntax detail; it is part of the design.

## Example

A notification preferences service that should stay consistent across several routes may belong at application scope. A multi-step wizard state service that should reset whenever the wizard is recreated may be better provided at the feature or component boundary.

## Mistakes To Avoid

- Providing a service too broadly and accidentally sharing mutable state across unrelated screens.
- Providing a service too narrowly and then rebuilding state every time a component re-renders.
- Choosing scope by habit instead of by the lifetime the feature actually needs.

## Review Prompt

How would you decide whether a service should be shared across the application, across a feature area, or only inside one component subtree?