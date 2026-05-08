# 11 Change Detection

This module turns performance talk into rendering evidence. The learner should be able to explain why Angular checked a component, identify where the expensive work actually happens, and choose the smallest optimization that reduces cost without hiding the real issue.

## Focus

- change-detection triggers and tree traversal
- default strategy versus OnPush
- identity tracking in list rendering
- expensive template work and derived state placement
- profiling and diagnostics before optimization

## Lessons

- `01-how-angular-change-detection-runs.md`
- `02-onpush-identity-and-rendering-cost.md`
- `03-guided-refactor-a-chatty-component-tree.md`

## Exercise

Review a dashboard feature that rerenders too much during typing, filtering, and navigation. Explain how you would identify the real trigger path, which component boundary owns the excess work, and which minimal changes would make the renders cheaper.

## Shared Lab

Use the shared [Phase 3 debugging and profiling lab](../../labs/03-debugging-and-profiling/README.md) to combine the lifecycle debugging workflow from module 10 with the render-cost analysis introduced here.

## Completion Checklist

See `notes/completion-checklist.md` before moving into RxJS foundations.

## Exit Criteria

The learner can explain what triggers Angular checks, can reason about when OnPush helps or does not help, and can propose a measured optimization plan instead of reaching for framework myths or blanket rewrites.