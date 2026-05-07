# 08 Forms

This module teaches forms as stateful application surfaces rather than a pile of inputs. The learner should be able to choose an appropriate Angular forms approach, design validation that helps the user recover, and keep submission and domain logic from leaking into the wrong places.

## Focus

- choosing between template-driven and reactive forms
- form state and control ownership
- validation and user feedback
- submission flows and failure handling
- scaling a form as complexity grows

## Lessons

- `01-choosing-a-form-approach.md`
- `02-validation-and-feedback-design.md`
- `03-guided-refactor-a-growing-form.md`

## Exercise

Use the runnable exercise set in [../../../exercises/04-forms/README.md](../../../exercises/04-forms/README.md) to refactor a growing release-request form into a clearer form model while keeping submission and server-failure state visible in the component.

## Completion Checklist

See `notes/completion-checklist.md` before moving into routing.

## Exit Criteria

The learner can choose a form strategy for a feature, can explain how validation and submission state should be modeled, and can refactor a growing form without mixing user feedback, domain rules, and transport concerns together.