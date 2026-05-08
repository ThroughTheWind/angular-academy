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

## Navigation And Discovery Contract

- The root `README.md` is the learner-first entry point and should stay focused on learning flow, not contributor process detail.
- `docs/README.md` is the contributor-facing hub for repository process, planning, and quality docs.
- `apps/README.md` and `exercises/README.md` are the landing pages for runnable checkpoint apps and runnable exercise sets. Keep them updated when a new surface becomes part of the expected path.
- Planned surfaces must say explicitly that they are planned or not scaffolded yet so navigation never implies a runnable workspace exists when it does not.

## README Structure Rules

Module `README.md` files should make these sections easy to find:

- opening context paragraph
- focus
- lessons
- exercise
- shared surface, when a checkpoint app or broader runnable surface matters
- completion checklist
- exit criteria

Use these rules for module navigation:

- Keep the module's local `exercises/` directory for brief-level module content.
- When a top-level runnable exercise set exists under `exercises/<id>/`, the module `README.md` must link that exact exercise set explicitly.
- When multiple modules share one runnable exercise set, every relevant module `README.md` should link it and explain the slice that module is meant to practice.
- When a module feeds a checkpoint app or planned app scope, link that surface in the module `README.md` once it helps the learner understand what the topic is building toward.

Exercise set `README.md` files should make these sections easy to find:

- goal
- structure
- focus
- run commands
- acceptance criteria
- validation notes

Use these rules for exercise-set navigation:

- The exercise set `README.md` should stay learner-facing and describe the runnable starter and solution pair.
- `exercises/README.md` should list each runnable exercise set, the best module handoff point, and the package names needed to run it.
- The related module `README.md` should point back to the exercise set so learners can move from concept to runnable practice without guessing.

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
- Update the nearest landing pages when a new runnable surface or contributor doc becomes part of the normal path.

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