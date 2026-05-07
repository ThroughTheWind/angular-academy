# Exercise: Refactor A Crowded Template

## Target Outcome

You are given a task-list template that currently mixes conditional blocks, repeated hover styling logic, and inline display formatting. Your goal is to propose a refactor that leaves the component responsible for state while moving repeated template concerns into the right Angular abstraction.

## Constraints

- Keep the component responsible for the task data and status decisions.
- Use built-in control flow for structural conditions unless you can justify a custom structural directive.
- Introduce a custom directive only for repeated element behavior or presentation behavior.
- Introduce a pipe only for display transformation.
- Do not move business rules into a pipe.

## Acceptance Criteria

- You identify at least one concern that should stay in the component.
- You identify at least one concern that should use built-in structural control flow.
- You identify one candidate for a custom directive and explain why it is not just component logic.
- You identify one candidate for a custom pipe and explain why it is display-only logic.
- Your proposed refactor makes the template easier to scan.

## Debugging Angle

One likely failure mode is extracting a pipe for logic that actually changes the meaning of the data. Another is creating a directive for a problem that would be clearer as plain markup and classes. Call out which mistake would be easiest to make in this scenario and how you would catch it during review.

## Verification

Write a short justification for each boundary you propose. If two teammates read your plan, they should be able to agree on which logic stays in the component and which logic moves into Angular template abstractions.