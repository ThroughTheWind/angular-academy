# Exercise: Refactor A Stale Refresh Flow

## Target Outcome

You are reviewing an Angular dashboard feature where routing, filter input, and manual refresh all trigger overlapping network work. Your goal is to describe how you would reshape that flow into a small RxJS pipeline that prevents stale results and keeps subscription ownership clear.

## Constraints

- Do not jump to advanced operator combinations that the module has not justified.
- Name the feature-owned stream before proposing operators.
- Keep local UI state local unless the async workflow truly owns it.
- Include at least one teardown decision and one cancellation decision.

## Acceptance Criteria

- You identify the triggers that should feed the same async workflow.
- You explain where the main subscription or template consumption boundary should live.
- You justify whether latest intent should win, and if so, how the stream expresses that.
- You describe how teardown should happen when the route or feature is destroyed.
- You name one refactor choice that would add unnecessary RxJS complexity and should be rejected.

## Debugging Angle

One likely mistake is blaming HTTP latency for stale results even when the real issue is that older requests are still allowed to update the screen. Explain how you would prove that ownership and cancellation are the real problem before changing the transport layer.

## Verification

Write a short async-flow note with five parts: triggers, stream shape, ownership boundary, teardown and cancellation plan, and retest. A reviewer should be able to follow the reasoning without seeing the implementation.