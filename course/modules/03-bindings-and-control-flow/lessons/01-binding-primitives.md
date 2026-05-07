# Binding Primitives

## Context

Angular templates become interactive through bindings, but beginners often memorize syntax before they understand what each binding actually communicates.

## Objective

Teach the role of interpolation, property binding, event binding, and two-way binding as different ways of connecting component state and user interaction.

## Core Idea

Each binding form answers a different question. Interpolation displays a value. Property binding configures the DOM or another component. Event binding reacts to user input. Two-way binding coordinates input and state when that tradeoff is justified.

## Example

A task component might interpolate the task title, bind a button's disabled state, react to a click event, and use two-way binding in a small editable field only when that makes the example clearer.

## Mistakes To Avoid

- Choosing two-way binding because it feels shorter, not because it clarifies the example.
- Treating interpolation and property binding as interchangeable.
- Piling too much work into event handlers without checking whether component state became confusing.

## Review Prompt

Explain when you would choose property binding instead of interpolation and when you would avoid two-way binding.