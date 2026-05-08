# Subscription Lifetime And Cancellation

## Context

Many Angular async bugs are not caused by the wrong API call. They happen because work outlives the screen that started it, or because stale requests finish after newer intent has already replaced them. This is where RxJS becomes an ownership and cleanup tool.

## Objective

Teach how Angular features should consume streams, decide where subscriptions belong, and stop stale or leaked async work.

## Core Idea

Not every Observable needs an imperative subscription. If the template owns the value, the `AsyncPipe` keeps subscription lifetime close to rendering. If a feature boundary owns the workflow, a component or service may compose streams explicitly and expose a smaller result. The key is matching subscription location to ownership.

Cancellation matters just as much. When new user intent replaces old work, the old work should usually stop mattering. A common example is search or filter input where the latest value should win. A basic `switchMap` pipeline expresses that rule clearly: a new trigger replaces the previous in-flight inner stream. When imperative subscriptions are necessary, teardown still has to be explicit, usually through Angular-aware cleanup such as `DestroyRef` with `takeUntilDestroyed`.

## Example

Typing in a filter box triggers a request on every keystroke. Without cancellation, slower responses from earlier keystrokes can arrive late and repaint stale results. If the component also subscribes manually and never tears down on navigation, the route can accumulate duplicate work over time. A feature-owned stream with `switchMap` and Angular teardown discipline matches the actual ownership boundary better than extra boolean flags.

## Mistakes To Avoid

- Subscribing manually in the component when the template could own the display concern.
- Using `switchMap` because it is famous without checking whether "latest intent wins" is actually the business rule.
- Forgetting that teardown is still required when the screen or feature boundary is destroyed.

## Review Prompt

When should a feature prefer `AsyncPipe`, when should it compose a stream in the component, and what evidence tells you that cancellation is required?