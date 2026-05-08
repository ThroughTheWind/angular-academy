# Exercise: Analyze And Reduce Unnecessary Renders

## Target Outcome

You are reviewing an Angular dashboard where typing into a filter input triggers expensive rerenders in a summary panel and list rows that did not materially change. Your goal is to explain how you would isolate the trigger path and propose a minimal optimization plan.

## Constraints

- Use Angular-specific evidence before proposing code changes.
- Do not jump to a global state-management rewrite.
- Keep the fix set as small as the measured problem allows.
- Include at least one verification step that would show the render cost actually improved.

## Acceptance Criteria

- You identify the event or state change that starts the extra checks.
- You name the component boundary where the unnecessary work becomes visible.
- You describe a minimal optimization plan using the right tools for the actual problem, such as OnPush, stable identity tracking, or moving derived work out of the template.
- You explain one measurement or focused check that would validate the improvement.
- You call out one tempting but low-value rewrite that should be rejected.

## Debugging Angle

One likely mistake is blaming backend latency or CSS complexity because the page feels slow. Explain how you would show that the real issue is binding work and component checks rather than network time or layout styling.

## Verification

Write a short performance note with five parts: trigger, hot path, hypothesis, change set, and retest. A reviewer should be able to follow your reasoning without seeing the implementation.

## Shared Lab Follow-Up

Use the shared [Phase 3 debugging and profiling lab](../../../labs/03-debugging-and-profiling/README.md) to connect render-cost analysis with the lifecycle and cleanup failures that often make Angular performance bugs harder to diagnose.