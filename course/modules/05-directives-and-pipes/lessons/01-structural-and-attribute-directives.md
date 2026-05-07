# Structural And Attribute Directives

## Context

As templates grow, beginners often repeat conditional markup, inline classes, and DOM behavior without realizing Angular already has abstractions for those decisions.

## Objective

Teach the difference between structural and attribute directives, when each changes template behavior, and when a custom directive is justified.

## Core Idea

Structural directives change whether or how a chunk of template exists. Attribute directives keep the element in place but change behavior or appearance around that element. That difference matters because it affects DOM shape, rendering, and how much state the template is trying to manage.

## Example

Using `@if` to remove an empty-state panel is a structural decision because Angular decides whether those nodes exist. A custom `appHoverReveal` directive that highlights a task row on pointer focus is an attribute-level behavior because the row still exists; only its interaction changes.

## Mistakes To Avoid

- Writing a custom directive before checking whether built-in control flow or host bindings already solve the problem.
- Treating directives as a place to hide unclear component design.
- Forgetting that structural directives affect DOM presence, which can change layout and accessibility behavior.

## Review Prompt

Describe one case where removing DOM nodes is the correct choice and one case where keeping the node but changing its behavior is the better choice.