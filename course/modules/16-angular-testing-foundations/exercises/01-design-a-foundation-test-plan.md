# Exercise: Design A Foundation Test Plan

## Target Outcome

You are reviewing a routed Angular feature with a resolver, a guard, an injected data service, a reactive form, and local async UI state. Your goal is to describe the first testing slice that would create real confidence without scattering the same assertions across every layer.

## Constraints

- Start from feature questions, not from preferred test utilities.
- Choose the smallest test scope that answers each question.
- Keep Angular-aware setup only where the behavior truly depends on Angular collaboration.
- Include at least one choice you would reject because it duplicates confidence.

## Acceptance Criteria

- You identify at least one unit-sized test, one component or Angular-aware test, and one broader integration-style test candidate.
- You explain why router or HTTP behavior belongs in one test boundary and not another.
- You describe where async or signal state should be observed without turning the test into generic timing logic.
- You reject at least one broad test idea because it adds noise without protecting a distinct behavior.
- You define one retest signal that would tell a reviewer the slice improved confidence.

## Debugging Angle

One likely mistake is adding a large routed test for every regression because it feels closest to user behavior. Explain how you would prove whether a smaller boundary could catch the same bug earlier and more readably.

## Verification

Write a short test-plan note with five parts: feature question, chosen boundary, Angular-aware setup, rejected overlap, and retest. A reviewer should be able to follow the reasoning without seeing the implementation.

When you are ready to move from planning to code, apply that note to [exercises/06-testing/README.md](../../../../exercises/06-testing/README.md).