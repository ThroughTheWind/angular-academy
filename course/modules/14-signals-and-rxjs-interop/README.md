# 14 Signals And RxJS Interop

This module teaches signals and RxJS as complementary tools with different ownership boundaries. The learner should be able to keep local and derived UI state simple with signals while preserving RxJS for external, time-based async workflows that still need cancellation, concurrency, and recovery rules.

## Focus

- choosing signals for local and derived state
- using computed values before reaching for effects
- keeping effects rare and intentional
- bridging signals and Observables with explicit interop boundaries
- avoiding reactive churn when both models exist in one feature

## Lessons

- `01-choose-signals-for-local-and-derived-state.md`
- `02-rxjs-interop-and-boundary-decisions.md`
- `03-guided-refactor-a-mixed-reactive-feature.md`

## Exercise

Review a dashboard feature where local selection state, summary derivation, filter state, and async refresh logic are all mixed together. Explain which parts should move to signals, which parts should stay in RxJS, and where interop should happen so the feature becomes easier to reason about.

## Shared Surface

Use the planned [Phase 3 dashboard checkpoint scope](../../../apps/phase-3-dashboard/README.md) as the future runnable destination for these tradeoffs. The derived summary state, filter UI, and refresh workflow in that app should make the signals-versus-RxJS decision visible.

## Completion Checklist

See `notes/completion-checklist.md` before moving into performance.

## Exit Criteria

The learner can explain what should become a signal, what should remain a stream, and how to bridge them without creating a reactive system that is harder to debug than the original code.