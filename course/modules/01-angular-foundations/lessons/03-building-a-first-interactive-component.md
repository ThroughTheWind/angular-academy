# Building A First Interactive Component

## Context

The module has already established the Angular mental model and the separation between class logic, templates, and styles. The next step is to walk through how those pieces come together in a small feature.

## Objective

Guide the learner through building a small standalone Angular component that renders state, responds to user input, and keeps styling decisions in the right place.

## Core Idea

The learner should experience Angular as a workflow: define a component boundary, decide what state belongs in the class, render it through the template, and keep presentation concerns in styles rather than in TypeScript.

## Guided Walkthrough

1. Pick a very small feature such as a profile card, task item, or counter panel.
2. Name the component and define what inputs, outputs, and local state it will need.
3. Write the template so interpolation and event binding are easy to read.
4. Keep the component class focused on state and behavior rather than layout rules.
5. Add styles that support the component without leaking unrelated concerns into TypeScript.
6. Review whether any part of the implementation would be easier to understand if it were split into a child component.

## Mistakes To Avoid

- Putting too much decision-making into the template expression itself.
- Hiding UI behavior in CSS when it belongs in component state.
- Overengineering the first component with abstractions that the learner cannot yet justify.

## Review Prompt

Explain how you decided what belonged in the component class, the template, and the stylesheet.