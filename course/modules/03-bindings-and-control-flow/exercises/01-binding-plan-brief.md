# Binding Plan Brief

## Problem

Design the bindings and view-state rules for a small interactive feature such as a task list with filtering, a profile editor preview, or a simple preference panel.

## Expected Outcome

Describe which values are interpolated, which properties are bound, which events are handled, and which states require conditional or repeated rendering.

## Acceptance Criteria

- Identify at least one example of interpolation, property binding, and event binding.
- Identify at least one use of built-in control flow.
- Explain one place where two-way binding is justified or deliberately avoided.
- Explain one place where logic should stay out of the template.

## Constraints

- Keep the feature small enough to reason about without services or routing.
- Prefer clarity over syntax density.

## Common Pitfalls

- Describing syntax without explaining why it was chosen.
- Hiding important logic inside template expressions.
- Treating all state changes as equivalent.