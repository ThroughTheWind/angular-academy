# Guided Refactor A Growing Form

## Context

Forms rarely stay simple. Requirements expand, validation gets richer, and what started as a few bound fields becomes a state-heavy feature that can overwhelm the component and template.

## Objective

Walk through a form refactor that makes control ownership, validation, and submission flow clearer as the form grows.

## Core Idea

The right refactor makes the form easier to reason about. That may mean changing form approach, isolating validation logic, grouping controls differently, or separating submit handling from raw input state. The point is not to add abstraction, but to give the form structure that matches its real complexity.

## Example

Imagine a task editor that now includes:

- conditional fields based on task type
- cross-field date validation
- asynchronous save state and submission errors
- reusable field groups for assignment details

One refactor path is:

- move to a more explicit reactive form model
- group related controls so the structure mirrors the feature
- isolate validation so reviewers can reason about it
- keep API submission logic at the service boundary instead of inside the form configuration

The result is a form that expresses its state model instead of hiding it inside a long template and a few event handlers.

## Mistakes To Avoid

- Migrating to a heavier form approach without clarifying what problem it solves.
- Letting submission logic blur together with local control validation.
- Keeping validation rules implicit when the form has become a core feature surface.

## Review Prompt

When a form becomes harder to maintain, what signals tell you the issue is the chosen form approach, the validation model, or the overall feature boundary?