# Exercise: Refactor The Route Design

## Target Outcome

You are reviewing an application whose routes grew organically. Related screens are scattered, access checks are repeated inside components, and some pages render before required data is ready. Your goal is to propose a route design that gives each concern a clearer owner.

## Constraints

- Make route structure follow the feature model.
- Use guards only for navigation access decisions.
- Use resolvers only when route-level data must be ready before activation.
- Keep screen-specific presentation behavior in routed components.

## Acceptance Criteria

- You propose a clearer route tree for the feature set.
- You identify at least one concern that should move into a guard.
- You identify at least one concern that should move into a resolver.
- You identify at least one concern that should stay in the routed component.
- You explain why the new route structure improves navigation clarity.

## Debugging Angle

One likely bug is putting too much logic in a resolver and making route activation opaque. Another is leaving access control scattered inside routed components where it is easy to miss. Explain which bug would be harder to diagnose later and why.

## Verification

Write a short route-design note that names the route hierarchy and the ownership of guards, resolvers, and routed components. A reviewer should be able to understand the navigation model without seeing the implementation.