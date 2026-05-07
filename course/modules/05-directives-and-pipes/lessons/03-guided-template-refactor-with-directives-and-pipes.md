# Guided Template Refactor With Directives And Pipes

## Context

The first time directives and pipes become useful is usually not in isolation, but during a refactor of a template that has started to collect too many small decisions.

## Objective

Walk through a practical template refactor that separates DOM structure, interaction behavior, and display formatting into clearer Angular boundaries.

## Core Idea

Refactoring should remove noise, not create indirection for its own sake. The right outcome is a template where structural decisions are easy to scan, repeated interaction behavior has one owner, and display formatting reads like intent instead of string manipulation.

## Example

Imagine a task board row that:

- shows a badge only for overdue tasks
- applies a repeated hover/focus treatment to several interactive rows
- formats remaining time with ad hoc string logic inline

The refactor could:

- keep the badge visibility in `@if`
- move the repeated hover/focus treatment into a directive
- move the remaining-time label into a pipe

The component still owns the task data and decisions about what the UI means. The directive and pipe only remove repeated template mechanics.

## Mistakes To Avoid

- Extracting a directive or pipe before you can clearly name the repeated concern.
- Moving component state management into directives because the template feels crowded.
- Refactoring multiple unrelated problems at once so the new abstraction boundaries are hard to review.

## Review Prompt

When a template feels noisy, what signals tell you to introduce a directive, what signals tell you to introduce a pipe, and what signals tell you to leave the logic where it is?