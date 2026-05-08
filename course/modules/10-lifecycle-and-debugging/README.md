# 10 Lifecycle And Debugging

This module opens Phase 3 by treating debugging as an engineering discipline instead of a panic response. The learner should be able to use Angular lifecycle knowledge to narrow failures quickly, explain why a bug appears when it does, and apply the smallest fix that actually addresses the cause.

## Focus

- lifecycle phases and what each one tells you
- render timing and state visibility
- debugging templates, inputs, and events systematically
- side-effect setup, cleanup, and teardown
- separating visible symptoms from root causes

## Lessons

- `01-component-lifecycle-and-render-sequence.md`
- `02-debugging-components-templates-and-events.md`
- `03-guided-debugging-a-lifecycle-bug.md`

## Exercise

Review a routed feature with a lifecycle-timed regression and explain how you would reproduce the bug, isolate the relevant lifecycle boundary, propose the smallest responsible fix, and verify that the regression is actually gone.

## Shared Lab

Continue into the shared [Phase 3 debugging and profiling lab](../../labs/03-debugging-and-profiling/README.md) to connect lifecycle reasoning with rendering diagnostics before moving deeper into change detection.

## Completion Checklist

See `notes/completion-checklist.md` before moving into change detection.

## Exit Criteria

The learner can explain when Angular code runs, can debug a lifecycle-related issue without guessing, and can separate timing and cleanup problems from broader state-management or routing concerns.