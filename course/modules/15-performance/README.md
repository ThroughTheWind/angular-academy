# 15 Performance

This module turns the earlier Phase 3 ideas into a practical review workflow. The learner should be able to profile a route, identify the real bottleneck, choose the smallest optimization that changes the measured result, and reject attractive changes that do not actually help.

## Focus

- profiling before optimization
- Angular DevTools and render evidence
- bundle shaping, lazy loading, and deferred work
- matching the optimization to the bottleneck
- documenting why one optimization is worth the complexity and another is not

## Lessons

- `01-profile-before-you-optimize.md`
- `02-shape-the-bundle-and-defer-work.md`
- `03-guided-performance-review-of-a-dashboard-route.md`

## Exercise

Review a dashboard route that feels slow on initial load and during repeated interactions. Explain how you would profile the route, identify whether the bottleneck is render cost, reactive churn, or shipped code, and choose a minimal optimization plan.

## Shared Surface

Use the planned [Phase 3 dashboard checkpoint scope](../../../apps/phase-3-dashboard/README.md) as the future runnable destination for this module. The profiling checklist in that scope should become the concrete validation surface for the optimizations introduced here.

## Completion Checklist

See `notes/completion-checklist.md` before moving into the platform and delivery phase.

## Exit Criteria

The learner can build a performance case from evidence, can connect a measured bottleneck to the correct Angular optimization surface, and can reject changes that sound advanced but do not improve the observed behavior.