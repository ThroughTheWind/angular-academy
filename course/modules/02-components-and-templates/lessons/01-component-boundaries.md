# Component Boundaries

## Context

Once learners can build a basic component, the next failure mode is keeping too much responsibility in one place.

## Objective

Teach how to recognize when a UI should stay in one component and when it should be split into smaller pieces.

## Core Idea

Component boundaries are a design decision. Good boundaries improve readability, reuse, and testing. Bad boundaries create unnecessary indirection or leave one component doing everything.

## Example

A task-list feature might keep data loading in a parent component while pushing task-row rendering into a smaller child component. The point is not reuse for its own sake. The point is separating concerns the learner can explain.

## Mistakes To Avoid

- Splitting components only because the file feels long.
- Keeping everything in one component because child components feel inconvenient.
- Creating a shared component before a real shared need exists.

## Review Prompt

Describe one signal that a component should be split and one signal that it should stay as it is.