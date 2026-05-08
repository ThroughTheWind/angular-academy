# Observables In Angular Data Flows

## Context

By this point in the course, Angular features already have route changes, HTTP reads, and user interactions that happen over time. Treating each async event as a separate one-off callback makes ownership blurry fast. RxJS becomes useful when the learner sees these events as one changing stream of work instead of as isolated moments.

## Objective

Teach the Observable model in Angular terms so the learner can describe what a stream represents before choosing operators or subscription patterns.

## Core Idea

An Observable models values over time. In Angular, that often means route parameters, form input changes, refresh triggers, HTTP results, or UI events that can arrive, overlap, and stop. The important design question is not "how do I subscribe to this?" but "what stream does this feature actually own?"

That framing keeps async code smaller. A dashboard search flow might own a stream of query changes that should cancel stale requests. A status banner might own a stream of request state transitions. Once the stream shape is clear, subscription location and operator choice become easier to defend.

## Example

A list page has three async influences: the active route filter, the search input, and a manual refresh button. Treating those as unrelated callbacks leads to duplicated fetch code and inconsistent loading state. Treating them as one feature-owned stream makes it easier to describe when data should reload and when previous work should stop mattering.

## Mistakes To Avoid

- Treating Observables as a harder version of Promises instead of as values over time.
- Starting with operator chains before naming the stream the feature actually owns.
- Subscribing in multiple places because each UI event looked separate at first.

## Review Prompt

If a screen can reload because of routing, typing, and a refresh button, what is the main stream the feature should describe before you write any subscriptions?