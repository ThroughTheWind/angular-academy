# Exercise: Debug A Lifecycle Regression

## Target Outcome

You are reviewing a routed Angular feature where reopening the same detail page creates duplicate refreshes and a stale status banner. Your goal is to describe how you would isolate the regression and identify the lifecycle boundary that actually owns the bug.

## Constraints

- Do not start by rewriting the architecture.
- Identify the precise lifecycle or cleanup problem before proposing a fix.
- Separate the visible symptom from the root cause.
- Keep the proposed repair as small as the evidence allows.

## Acceptance Criteria

- You describe a reliable reproduction path.
- You identify where setup starts and where teardown should happen.
- You explain the smallest fix that addresses the lifecycle mismatch.
- You name at least one verification step that would prove the regression is gone.
- You identify one misleading symptom that could send a reviewer toward the wrong cause.

## Debugging Angle

One likely mistake is changing service logic because duplicate network activity is visible, even though the real bug is duplicated component setup or missing cleanup. Explain how you would disprove the service as the primary cause before editing it.

## Verification

Write a short debugging note with five parts: symptom, hypothesis, evidence, fix, and retest. A reviewer should be able to follow your reasoning without seeing the implementation.

## Shared Lab Follow-Up

Continue into the shared [Phase 3 debugging and profiling lab](../../../labs/03-debugging-and-profiling/README.md). That lab reuses the same investigative discipline, but adds render-cost evidence and profiling decisions so you can separate lifecycle bugs from change-detection cost.