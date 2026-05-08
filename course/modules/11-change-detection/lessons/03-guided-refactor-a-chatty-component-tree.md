# Guided Refactor: A Chatty Component Tree

## Context

Most real Angular performance issues are not caused by one catastrophic mistake. They come from a chain of smaller decisions: derived data inside templates, unstable identities, broad parent updates, and component boundaries that do not communicate intent clearly.

## Objective

Walk through a small performance refactor that starts with evidence, isolates the hot path, and applies only the optimizations the component tree actually needs.

## Core Idea

The disciplined order is measure, isolate, refactor, and retest. Start by identifying which interaction triggers excessive checks. Then narrow the component boundary where the extra work appears. Only after that should you decide whether the fix belongs in derived-state placement, identity tracking, OnPush, or a smaller template rewrite.

This matters because performance folklore is expensive. Rewriting services, caching everything, or introducing broader state machinery can add complexity without reducing the render cost that caused the slowdown.

## Example

Imagine an analytics screen with a parent container, a filter toolbar, a results list, and summary cards. Typing in the filter box causes summary cards and list rows to reevaluate formatting helpers that do not depend on the active input. A focused refactor would move derived view models out of the template, add stable tracking for list items, convert the row component to OnPush, and retest with Angular DevTools or simple render counters.

## Mistakes To Avoid

- Starting with a global architecture rewrite before identifying the hot path.
- Assuming OnPush alone fixes expensive template work.
- Using `setTimeout` or manual detector APIs to hide a rendering symptom you have not explained yet.

## Review Prompt

If a filter interaction makes unrelated summary components rerender, what is the smallest set of questions you would ask before choosing a fix?