# Exercise: Draw The Reactive Boundary

## Target Outcome

You are reviewing an Angular dashboard where signals, Subjects, async pipes, and manual subscriptions all coexist without a clear boundary. Your goal is to describe how you would separate local and derived UI state from external async workflows so the feature becomes easier to reason about.

## Constraints

- Decide ownership before choosing APIs.
- Prefer computed state over effects when the value is derivable.
- Keep RxJS where cancellation, overlap, retry, or transport concerns still matter.
- Avoid conversions that only move confusion from one reactive model to another.

## Acceptance Criteria

- You identify at least two pieces of state that should move to signals.
- You identify at least one workflow that should stay in RxJS and explain why.
- You place interop at a stable boundary instead of converting values repeatedly.
- You explain where effects are justified and where they should be rejected.
- You name one refactor that would look modern but would make the feature harder to debug.

## Debugging Angle

One likely mistake is converting a complex Observable into a signal and assuming the design is now simpler even though ownership stayed unclear. Explain how you would prove whether the boundary improved before accepting that refactor.

## Verification

Write a short boundary note with five parts: local state, external async state, interop seam, effect policy, and retest. A reviewer should be able to follow the design without seeing the implementation.