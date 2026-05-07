# Angular Academy Copilot Instructions

This repository teaches modern Angular through lessons, exercises, and checkpoint applications.

## Repository Priorities

- Keep Angular guidance aligned with Angular 21 unless a file explicitly teaches migration or legacy patterns.
- Default to standalone Angular APIs, strict typing, built-in control flow, signals-aware patterns, and current SSR guidance.
- Optimize for clarity, maintainability, and teachability before cleverness.
- Prefer repository improvements that make future AI authoring safer and more consistent.

## Content Rules

- Every curriculum change should preserve a clear beginner-to-senior learning path.
- Lessons should explain why a pattern exists, when to use it, and the most common failure modes.
- Exercises should include a target outcome, constraints, acceptance criteria, and a debugging angle where possible.
- Solutions should explain tradeoffs, not just show final code.

## Angular Rules

- Treat change detection, RxJS, signals, routing, forms, and SSR as first-class topics.
- Avoid teaching outdated NgModule-first architecture as the default.
- Use current Angular terminology and APIs.
- Mark opinionated architectural choices as tradeoffs rather than universal rules.

## Editing Rules

- Preserve numeric ordering for modules and lessons.
- Keep repository structure stable unless the change clearly improves authoring or learning flow.
- When creating new curriculum content, update the relevant docs or metadata that make it discoverable.
- Favor smaller iterative changes over large speculative content dumps.