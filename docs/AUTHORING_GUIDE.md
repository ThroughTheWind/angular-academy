# Authoring Guide

This document defines how modules, lessons, exercises, and solutions are represented in the repository.

## Module Shape

Each module directory should contain:

- `module.yaml`
- `README.md`
- `lessons/`
- `exercises/`
- `solutions/`
- `notes/` or equivalent debugging and gotchas content

## Required Metadata

Each `module.yaml` should define at least:

- `id`
- `title`
- `phase`
- `level`
- `prerequisites`
- `outcomes`
- `topics`
- `lessons`
- `exercise_count`
- `status`

## Lesson Pattern

Each lesson should make these sections easy to find:

- context
- objective
- explanation
- example or walkthrough
- mistakes to avoid
- review prompt

## Exercise Pattern

Each exercise should include:

- problem statement
- expected outcome
- acceptance criteria
- constraints
- manual or automated checks
- common pitfalls

## Solution Pattern

Each solution should include:

- solution summary
- key Angular decisions
- tradeoffs or alternatives
- follow-up refactoring ideas

## Authoring Rules

- Keep module scope coherent.
- Do not write lesson text that repeats the same concept in multiple files without adding new value.
- Prefer progressive build-up over dumping a finished architecture all at once.
- When a topic is difficult, add a debugging or failure-analysis section.
- Keep examples aligned with Angular 21 terminology and APIs.

## Incremental Rollout

The repository should evolve in this order:

1. source-of-truth docs and metadata
2. lesson and exercise templates
3. first real modules
4. first checkpoint app
5. validation expansion

Use `docs/IMPLEMENTATION_BACKLOG.md` to track the current execution slice, milestone status, and next promoted work items.

Use `docs/MODULE_WORKFLOW.md` for the step-by-step process of turning a module idea into a validated repository artifact.

Use `docs/EXERCISE_WORKFLOW.md` for runnable or brief-only exercise creation, `docs/PHASE_RELEASE_CHECKLIST.md` before closing a milestone, `docs/PERFORMANCE_REVIEW_CHECKLIST.md` when a sample app is meant to teach rendering or bundle tradeoffs, `docs/TESTING_BASELINE.md` when adding or reviewing automated tests, `docs/PRODUCTION_ACCEPTANCE_CHECKS.md` when a platform-facing example must teach accessibility, SSR, performance, or localization quality, and `docs/VERSION_DRIFT_REVIEW.md` when Angular version changes may affect course accuracy.