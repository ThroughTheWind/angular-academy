# Contributing

This repository is structured as a course platform, not just an application codebase. Every contribution should improve one of these surfaces:

- curriculum structure and learning paths
- lesson and exercise quality
- runnable Angular examples
- validation and contributor tooling

## Baseline Standards

- Target Angular 21 unless a lesson explicitly teaches migration or compatibility.
- Prefer standalone APIs, built-in control flow, signals-aware patterns, and current SSR guidance.
- Keep examples strict, minimal, and production-relevant.
- Do not add sample code that teaches deprecated Angular patterns unless the lesson is explicitly about legacy code or migration.

## Content Contract

Each course module should eventually include:

- `module.yaml` for machine-readable metadata
- `README.md` for human-readable overview and sequencing
- at least one concept lesson
- at least one guided coding lesson
- at least one exercise starter
- at least one reviewed solution
- gotchas or debugging notes
- a completion checklist

## Naming

- Use numeric prefixes for modules and exercises so the learning order is stable in diffs and directory listings.
- Use kebab-case for directory names.
- Keep filenames explicit: `01-lesson-name.md`, `exercise.md`, `solution-notes.md`.

## Review Expectations

Before opening a pull request:

1. Keep changes focused on one module or one infrastructure concern.
2. Update related docs when structure or conventions change.
3. Ensure validation passes once dependencies are installed.
4. Confirm the change still teaches Angular 21 practices unless it is intentionally contrasting older patterns.
5. Update `docs/IMPLEMENTATION_BACKLOG.md` if the change advances, reorders, or narrows tracked execution work.

## AI-Assisted Authoring

AI is encouraged for drafting and iteration, but not as a substitute for review.

- Verify Angular API choices against current Angular docs.
- Keep examples runnable or clearly marked as illustrative.
- Remove vague filler, generic explanations, and repeated text.
- Prefer exercises that require reasoning, debugging, or refactoring rather than only following steps.

## Scope Discipline

This repository starts docs-first. Do not introduce large application code or framework tooling unless it fits the current rollout slice.

The current priority order is:

1. repository scaffold
2. AI authoring guidance
3. curriculum and templates
4. first lessons and exercises
5. first checkpoint Angular app

For module-by-module implementation, use `docs/MODULE_WORKFLOW.md`.

For exercise work, use `docs/EXERCISE_WORKFLOW.md`. Before closing a phase, use `docs/PHASE_RELEASE_CHECKLIST.md`. When Angular version changes may affect guidance, use `docs/VERSION_DRIFT_REVIEW.md`.