# Guided Review: A Routed Feature For Accessibility

## Context

The first useful accessibility review should not try to certify the whole application. It should take one routed feature, identify the highest-value accessibility boundaries, and produce a repair plan that a normal feature team can actually implement.

## Objective

Walk through how to perform a small accessibility and UX quality review of a routed Angular feature.

## Core Idea

Start with one user path. Trace the structure they see, the keyboard path they follow, the focus changes they experience, and the feedback they receive as async work changes. Then separate the issues by boundary: semantics, focus flow, keyboard behavior, or async communication. This makes fixes more precise and keeps the review from collapsing into generic "make it more accessible" feedback.

This matters because accessibility reviews lose value when they become vague. Angular features usually fail for specific reasons: the wrong semantic element, an unowned focus transition, a conditional panel with unclear keyboard behavior, or feedback that appears visually without helping the current task.

## Example

Imagine reviewing the request list to detail to edit flow in the CRUD app. The review might find that the route heading is not the first meaningful focus target, the coordinator-access toggle changes available actions without clear feedback, and the edit form's validation summary does not help the user recover efficiently. Those are concrete issues with clear owners.

## Mistakes To Avoid

- Turning the review into a generic style critique.
- Reporting every issue as an ARIA problem before checking semantic HTML and flow ownership.
- Mixing routed-flow problems with isolated component problems until neither has a clear fix path.

## Review Prompt

If you could keep only three accessibility findings from a routed feature review, how would you choose them so they protect the most meaningful user path?