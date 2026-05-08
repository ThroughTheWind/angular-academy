# 17 End-To-End And Quality Automation

This module teaches browser automation as a narrow confidence surface, not as a substitute for all other testing. The learner should be able to explain which user journeys deserve Playwright-level coverage, which ones should stay at lower layers, and how to keep end-to-end suites valuable instead of slow and noisy.

## Focus

- choosing the right browser-level journeys
- using Playwright for high-value routed flows
- defining smoke checks and release-confidence slices
- adding quality assertions without rebuilding the full test pyramid in the browser
- avoiding flake, duplication, and low-signal end-to-end coverage

## Lessons

- `01-choose-the-right-browser-journeys.md`
- `02-design-release-confidence-with-playwright.md`
- `03-guided-plan-an-end-to-end-slice.md`

## Exercise

Complete [exercises/07-end-to-end/README.md](../../../exercises/07-end-to-end/README.md) by turning its starter Playwright slice into a small release-confidence suite. The target surface is the same routed Phase 2 CRUD feature used in the testing-foundations exercise, but the browser layer should only keep the journeys that uniquely prove routed behavior.

## Shared Surface

Use [exercises/07-end-to-end/README.md](../../../exercises/07-end-to-end/README.md) as the first runnable destination for this module, and [apps/phase-2-crud/README.md](../../../apps/phase-2-crud/README.md) as the broader feature surface it draws from. Together they provide credible create, edit, detail, and guarded-access flows without forcing the course to wait for the later platform app.

## Repository Baseline

Use [docs/TESTING_BASELINE.md](../../../docs/TESTING_BASELINE.md) for the default tool direction: Vitest for unit and component coverage, Playwright for end-to-end journeys.

## Completion Checklist

See `notes/completion-checklist.md` before moving into accessibility and UX quality.

## Exit Criteria

The learner can choose a small set of high-value browser journeys, can explain why those journeys belong in Playwright instead of lower layers, and can reject end-to-end coverage that is broad, flaky, or redundant.