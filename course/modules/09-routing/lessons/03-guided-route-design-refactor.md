# Guided Route Design Refactor

## Context

Routing problems often emerge gradually: duplicated navigation logic, awkward route nesting, and features that cannot clearly decide what data should be ready before activation.

## Objective

Walk through a route refactor that improves navigation clarity, aligns URLs with feature boundaries, and places guards and resolvers deliberately.

## Core Idea

The best route refactor makes the feature map easier to understand. It should become clearer which screens belong together, what users can navigate to directly, which routes require access checks, and which routes need data resolved before rendering. If the route tree becomes more clever but not clearer, the refactor failed.

## Example

Imagine an application where:

- list, detail, and edit screens live under unrelated top-level routes
- auth checks are repeated inside several components
- some routes render before critical data is ready

One better structure is:

- group related screens under a shared feature route
- move route-entry access checks into a guard
- use a resolver only for data that the route genuinely needs before activation
- keep screen-specific loading and UI behavior in the component

The application becomes easier to navigate and easier to reason about because route design now reflects the feature model.

## Mistakes To Avoid

- Using guards and resolvers to hide poor feature boundaries.
- Deeply nesting routes only because the URLs look tidy.
- Letting route configuration own presentation concerns that the component should handle.

## Review Prompt

When route design feels wrong, how do you tell whether the problem is navigation structure, access control, data readiness, or the feature boundaries themselves?