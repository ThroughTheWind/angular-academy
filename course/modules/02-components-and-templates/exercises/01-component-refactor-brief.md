# Component Refactor Brief

## Problem

You are given a feature description for a small dashboard card that currently feels like one large component. Plan a better component and template structure.

## Expected Outcome

Produce a parent-child component plan, explain the responsibility of each component, and describe how the templates stay readable.

## Acceptance Criteria

- Define at least one parent component and two child components.
- Explain why each boundary exists.
- Identify which component should own orchestration.
- Describe one semantic template improvement that is independent of styling.

## Constraints

- Keep the feature small enough for a beginner-to-early-intermediate module.
- Do not introduce shared state or services unless the feature truly needs them.

## Common Pitfalls

- Extracting child components that add no clarity.
- Treating visual grouping as the only reason to split a component.
- Forgetting that templates should remain understandable to humans first.