# 13 RxJS Advanced

This module turns RxJS from a readable foundation into a set of explicit concurrency and recovery decisions. The learner should be able to defend why a feature uses latest-wins, queueing, ignore-while-busy, or parallel work, and place error handling where it protects the user experience without hiding failures.

## Focus

- choosing flattening operators by business rule
- handling overlap, backpressure, and repeated triggers
- placing error boundaries where the feature can recover cleanly
- retry and fallback decisions that keep failures visible
- keeping advanced streams readable under real Angular feature pressure

## Lessons

- `01-choose-the-right-flattening-strategy.md`
- `02-error-handling-retry-and-stream-boundaries.md`
- `03-guided-refactor-a-reactive-dashboard-workflow.md`

## Exercise

Review a dashboard feature where polling, manual refresh, filter changes, and detail loading all compete for the same async surface. Explain how you would choose the right concurrency rules and error boundaries without turning the code into an unreadable operator chain.

## Shared Surface

Use the planned [Phase 3 dashboard checkpoint scope](../../../apps/phase-3-dashboard/README.md) as the future runnable destination for these patterns. The live refresh mode, detail loading, and recovery behavior in that app should make concurrency and error-boundary choices observable.

## Completion Checklist

See `notes/completion-checklist.md` before moving into signals and RxJS interop.

## Exit Criteria

The learner can choose advanced RxJS operators by feature rule, can place retry and recovery logic at the right boundary, and can explain why a readable reactive workflow is stronger than a clever but opaque one.