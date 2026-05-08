# 18 Accessibility And UX Quality

This module treats accessibility and UX quality as part of Angular feature ownership, not as polish added after the UI appears to work. The learner should be able to review a routed, async feature for semantic clarity, focus behavior, keyboard flow, and feedback quality before the issue reaches production.

## Focus

- semantic structure in Angular templates
- focus management across routed and conditional UI
- keyboard flow and interactive control quality
- loading, error, and success feedback for async features
- reviewing accessibility as a feature boundary instead of a final audit checkbox

## Lessons

- `01-build-accessibility-into-feature-boundaries.md`
- `02-focus-keyboard-and-async-feedback-quality.md`
- `03-guided-review-a-routed-feature-for-accessibility.md`

## Exercise

Complete [exercises/08-accessibility/README.md](../../../exercises/08-accessibility/README.md) by repairing a small routed accessibility slice on the Phase 2 CRUD surface. The target flow stays focused on contextual action names, focus recovery after invalid submit, and meaningful routed feedback before any formal audit tooling is introduced.

## Shared Surface

Use [exercises/08-accessibility/README.md](../../../exercises/08-accessibility/README.md) as the first runnable destination for this module, and [apps/phase-2-crud/README.md](../../../apps/phase-2-crud/README.md) as the broader feature surface it draws from. Together they provide routed detail and editor flows, validation surfaces, and guarded navigation before the later platform app arrives.

## Completion Checklist

See `notes/completion-checklist.md` before moving into SSR, prerendering, and hydration.

## Exit Criteria

The learner can explain how accessibility and UX quality follow feature ownership, can review a routed Angular screen for practical issues before formal tooling, and can separate semantic, focus, keyboard, and async-feedback problems instead of calling them all generic UX polish.