# Exercise: Choose The Form Strategy

## Target Outcome

You are reviewing a feature that started as a small settings form but now includes conditional fields, cross-field validation, submit-in-progress state, and server-side validation failures. Your goal is to decide which Angular forms approach fits best and where the form, validation, and submission responsibilities should live.

## Constraints

- Choose the form approach based on complexity, not habit.
- Keep transport and persistence concerns outside the form definition when possible.
- Distinguish local validation from submission failures.
- Keep the final design understandable to a teammate reading it for the first time.

## Acceptance Criteria

- You justify template-driven or reactive forms for the scenario.
- You identify where local field validation, cross-field validation, and server errors should be represented.
- You explain which responsibilities belong in the component, the form model, and a service boundary.
- You describe one sign that the chosen form design would no longer scale.

## Debugging Angle

One likely failure mode is representing every problem as a field error even when the failure came from submission or broader business rules. Another is moving too much form-specific state into a service and making the screen harder to read. Explain which failure would be easier to introduce in this feature.

## Verification

Write a short architecture note for the form. A reviewer should be able to tell why you chose the form approach and how validation and submission state are split.