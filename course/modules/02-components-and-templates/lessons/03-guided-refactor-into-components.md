# Guided Refactor Into Components

## Context

Learners need a concrete workflow for turning an overloaded UI idea into smaller Angular pieces without drifting into premature architecture.

## Objective

Guide the learner through refactoring one dense feature into a parent component and a few focused child components.

## Core Idea

Refactoring is not just moving markup around. It is deciding which component owns data, which component owns presentation, and where template structure becomes easier to reason about.

## Guided Walkthrough

1. Start with a small but crowded feature such as a task card with metadata, actions, and status display.
2. Mark which parts of the UI are conceptually separate rather than only visually separate.
3. Keep one parent component responsible for overall orchestration.
4. Extract one or two child components whose markup becomes easier to read once separated.
5. Review whether the extracted components actually reduced cognitive load.
6. Stop refactoring when the structure becomes clearer. Do not invent extra layers without a reason.

## Mistakes To Avoid

- Extracting components without being able to explain the new boundary.
- Moving complexity into too many files and calling that improvement.
- Confusing template cleanup with state-management design.

## Review Prompt

Explain how you would justify each extracted component to another developer on the team.