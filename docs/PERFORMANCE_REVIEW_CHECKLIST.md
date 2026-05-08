# Performance Review Checklist

Use this checklist when a sample app or checkpoint app is meant to teach Angular rendering, reactivity, or bundle tradeoffs.

The goal is not to force every app through the same optimization pass. The goal is to make performance review evidence-driven, narrow, and teachable.

## When To Use It

Run this review when:

- a module or milestone claims to teach performance, rendering cost, or profiling
- a runnable app is expected to demonstrate change-detection or reactive tradeoffs
- a route feels slow and contributors need to decide whether the bottleneck is render work, reactive churn, or shipped code
- a proposed optimization would make the code materially more complex

## Profiling Baseline

- identify one slow path before collecting traces
- record the exact trigger for that slow path
- separate initial-load issues from repeated-interaction issues
- use Angular DevTools, browser performance tooling, render counters, or equivalent evidence before proposing changes
- note which component, route, or feature boundary appears to own the hot path

## Rendering Review

- confirm whether the cost comes from check frequency, expensive checks, or both
- identify whether repeated lists have stable identity tracking
- identify whether hot derived work lives in the template when it should move to a clearer boundary
- explain whether a component-boundary change such as OnPush would reduce cost or only hide unclear state ownership
- define one focused retest for the specific render bottleneck

## Reactive Review

- identify whether subscriptions, polling, or refresh flows survive longer than the route that started them
- verify whether stale async work is still allowed to repaint the screen after newer user intent arrives
- distinguish local and derived UI state from external async workflows before proposing a signals or RxJS refactor
- explain whether the bottleneck belongs to stream design, signal boundaries, or rendering work rather than treating them as the same problem
- reject reactive rewrites that add operator or interop complexity without changing the measured hot path

## Bundle And Deferral Review

- identify whether the user is paying for code before they need the feature
- decide whether route splitting, lazy loading, or deferred rendering targets the measured initial-load bottleneck
- verify that deferred work is truly secondary and not part of the user's first meaningful interaction
- note which feature boundary owns the bundle or deferral decision
- define one retest that compares before-and-after shipped-cost behavior

## Decision Quality Review

- write down the optimization being considered and the bottleneck it is supposed to improve
- name one tempting optimization that should be rejected and why
- keep the change set narrow enough that a reviewer can validate it in one pass
- explain how the optimization preserves or improves code ownership instead of only changing the trace
- capture any intentionally deferred follow-up work in the backlog

## Exit Standard

Do not call a performance review complete until the reviewer can answer all of the following:

- What was slow?
- What evidence proved the bottleneck category?
- Which Angular boundary owned the problem?
- Why does the chosen optimization fit that bottleneck better than the rejected alternatives?
- What retest proved the change mattered?