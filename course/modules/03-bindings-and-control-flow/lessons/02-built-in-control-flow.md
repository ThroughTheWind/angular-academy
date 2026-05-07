# Built-In Control Flow

## Context

Angular's built-in control flow makes conditional and repeated rendering easier to read, but it still requires good judgment about what belongs in the template.

## Objective

Teach how to use `@if` and `@for` intentionally while keeping template logic readable.

## Core Idea

Control flow should make state-driven rendering clearer, not hide complexity. The template should communicate what is rendered and why, while the component class should keep derived logic understandable.

## Example

A task-list template can use `@if` to render an empty state and `@for` to render tasks, while derived filtering or sorting decisions stay readable rather than becoming a wall of inline expressions.

## Mistakes To Avoid

- Treating `@if` and `@for` as permission to move business logic into the template.
- Writing repeated rendering without considering item identity and future performance.
- Nesting control flow so deeply that the view stops being readable.

## Review Prompt

Explain how built-in control flow improves readability and where it can still go wrong.