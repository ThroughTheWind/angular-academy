# 05 Directives And Pipes

This module opens Phase 2 by teaching how to move repeated template behavior and display-only transformation into the right Angular abstraction. The goal is not to create custom directives and pipes everywhere, but to recognize when templates become noisy enough that a reusable boundary improves clarity.

## Focus

- structural versus attribute directives
- DOM behavior versus visual behavior
- host interaction inside directives
- display transformation with pipes
- reducing template noise without hiding intent

## Lessons

- `01-structural-and-attribute-directives.md`
- `02-pipes-and-display-transformation.md`
- `03-guided-template-refactor-with-directives-and-pipes.md`

## Exercise

Refactor a crowded task-list template by deciding which concerns belong in built-in directives, a custom directive, and a custom pipe.

## Completion Checklist

See `notes/completion-checklist.md` before moving to services and dependency injection.

## Exit Criteria

The learner can explain what a directive changes, what a pipe changes, and when a template should be refactored into one of those abstractions instead of keeping more logic in the component.