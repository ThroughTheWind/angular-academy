# Debugging Components, Templates, And Events

## Context

Learners often jump straight to code edits as soon as a component looks wrong. That habit makes Angular bugs harder because the visible symptom may come from the template, an input boundary, an event path, or a lifecycle timing mistake somewhere else.

## Objective

Teach a repeatable debugging workflow that narrows the failure before proposing a fix.

## Core Idea

Effective debugging starts by reducing the problem. Reproduce the issue in the fewest steps possible, decide which boundary is most likely wrong, and gather one piece of evidence that could disprove your current hypothesis. In Angular, that often means deciding whether to inspect the template binding, component state, event wiring, lifecycle timing, or cleanup behavior first.

## Example

Suppose a dismissible banner closes and then immediately reappears after a route change. The first useful question is not "Which line should I change?" It is "Did the component recreate itself with the same initial state, or did some lingering subscription fire after navigation?" That question tells you whether to inspect setup and teardown instead of only staring at the click handler.

## Mistakes To Avoid

- Editing the first suspicious line before you can reproduce the bug reliably.
- Adding logs everywhere without a clear hypothesis.
- Looking only at data values and ignoring DOM timing or event order.

## Review Prompt

How do you decide whether the next debugging step should inspect the template, component state, event flow, or lifecycle timing?