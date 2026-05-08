# 12 RxJS Foundations

This module teaches RxJS as an ownership tool for Angular async work, not as a catalog of operators to memorize. The learner should be able to explain what a stream represents, decide where subscriptions belong, and prevent stale work by using cancellation and teardown intentionally.

## Focus

- what Observables model in Angular features
- template consumption versus imperative subscription
- subscription lifetime and teardown discipline
- cancellation for user-driven refresh and search flows
- small, readable pipelines before advanced operator combinations

## Lessons

- `01-observables-in-angular-data-flows.md`
- `02-subscription-lifetime-and-cancellation.md`
- `03-guided-refactor-an-imperative-refresh-flow.md`

## Exercise

Review a dashboard refresh flow that mixes manual subscriptions, nested callbacks, and stale response handling. Explain how you would reshape the async work into a feature-owned stream without introducing more complexity than the flow actually needs.

## Shared Surface

Use the planned [Phase 3 dashboard checkpoint scope](../../../apps/phase-3-dashboard/README.md) as the future runnable destination for these patterns. The refresh trigger, filter toolbar, and detail interactions in that app should make subscription lifetime and cancellation choices visible.

## Completion Checklist

See `notes/completion-checklist.md` before moving into RxJS advanced.

## Exit Criteria

The learner can explain what a stream represents, can choose where subscriptions belong, and can refactor a simple async feature flow toward cancellation and teardown discipline without turning the code into operator theater.