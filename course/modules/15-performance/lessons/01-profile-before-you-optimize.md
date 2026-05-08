# Profile Before You Optimize

## Context

By the time a learner reaches performance work, they have already seen change detection, RxJS, signals, and mixed reactive features. The main risk now is acting on performance folklore instead of on evidence. A useful performance workflow starts with measurement, not with a favorite optimization.

## Objective

Teach a profiling-first workflow that identifies the hot path, the trigger, and the cost type before changing code.

## Core Idea

Performance problems usually fall into a few categories: too much render work, too much reactive churn, too much shipped code, or poorly timed feature initialization. The right profiling workflow asks which user interaction feels slow, which trigger starts the cost, what component or workflow owns the hot path, and what evidence proves the bottleneck is real.

Angular-specific tools matter here. Angular DevTools, render counters, and browser performance tooling help answer whether the route is doing too much binding work, loading too much code up front, or repeating work that should be deferred. Without that evidence, optimizations become guesses with better branding.

## Example

A dashboard route feels slow both on first load and while typing in the filter input. Those may be different problems. Initial load may point to shipped code or eager feature setup. Slow typing may point to render cost or reactive churn. Profiling should separate those cases before any optimization is proposed.

## Mistakes To Avoid

- Applying OnPush, memoization, or caching before identifying the bottleneck category.
- Treating all slowness as a rendering problem when bundle size or eager initialization may be the real issue.
- Measuring only once and assuming the first trace explains every slow interaction.

## Review Prompt

If one route is slow on initial load and another interaction is slow only after the page is already open, what questions would you ask to prove those are different bottlenecks?