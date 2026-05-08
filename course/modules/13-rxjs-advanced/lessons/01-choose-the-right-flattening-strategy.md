# Choose The Right Flattening Strategy

## Context

RxJS stops feeling foundational when one feature has multiple overlapping triggers and each one carries a different business rule. Some workflows want the latest value only. Some must queue work. Some should ignore repeated clicks while busy. Some can run in parallel. The operator choice matters because it changes behavior, not because it changes style.

## Objective

Teach flattening strategy as a business-rule decision so the learner can defend operator choice with feature behavior instead of memorized slogans.

## Core Idea

The important question is what should happen when a new trigger arrives before the old inner work completes. If the newest intent should replace the old one, `switchMap` fits. If each request must finish in order, `concatMap` fits. If repeated triggers during active work should be ignored, `exhaustMap` fits. If parallel work is acceptable and its results can coexist safely, `mergeMap` fits.

What makes this advanced is not the number of operators. It is the need to match user intent, server behavior, and UI ownership. The wrong operator can hide bugs by canceling work that should complete, queueing work that should have been discarded, or allowing overlap that scrambles the visible result.

## Example

A dashboard search box should usually use latest-wins semantics because older queries no longer represent user intent. A bulk save flow may need ordered completion because each request mutates the same entity set. A refresh button that should ignore frantic repeated clicks while one refresh is already running may justify `exhaustMap`. These are not style preferences. They are different product rules.

## Mistakes To Avoid

- Choosing an operator because it was used in another feature with different rules.
- Treating every async overlap as a `switchMap` problem.
- Forgetting that parallel work can make the final UI ambiguous even when the code technically succeeds.

## Review Prompt

When a feature has route changes, refresh clicks, and detail loads, which of those flows can tolerate overlap and which ones need a stricter rule?