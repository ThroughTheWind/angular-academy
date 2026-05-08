# 16 Angular Testing Foundations

This module turns testing into a boundary decision instead of a confidence ritual. The learner should be able to explain what question a test is meant to answer, choose the smallest Angular testing surface that can answer it, and keep the test readable enough that it actually helps future changes.

## Focus

- choosing the right test scope for the behavior under review
- using TestBed without turning setup into the main problem
- testing component, service, router, HTTP, async, and signal boundaries intentionally
- keeping assertions near the observable user or feature outcome
- designing a defensible first testing slice for a routed Angular feature

## Lessons

- `01-choose-the-right-angular-test-scope.md`
- `02-testbed-components-http-and-router-boundaries.md`
- `03-guided-design-a-test-slice-for-a-feature.md`

## Exercise

Complete [exercises/06-testing/README.md](../../../exercises/06-testing/README.md) by turning its TODO-based starter into a real Vitest slice. The target surface is a routed Phase 2 feature with a store, HTTP bootstrap load, resolver, guard, and reactive editor.

## Shared Surface

Use [exercises/06-testing/README.md](../../../exercises/06-testing/README.md) as the first runnable destination for this module, and [apps/phase-2-crud/README.md](../../../apps/phase-2-crud/README.md) as the broader feature surface it draws from. Together they provide store, resolver, guard, HTTP, async, signal, and reactive-form boundaries before end-to-end automation arrives in the next module.

## Completion Checklist

See `notes/completion-checklist.md` before moving into end-to-end and quality automation.

## Exit Criteria

The learner can justify test scope, can choose the right Angular testing boundary for a feature behavior, and can design a test slice that increases confidence without smearing the same assertion across every layer.