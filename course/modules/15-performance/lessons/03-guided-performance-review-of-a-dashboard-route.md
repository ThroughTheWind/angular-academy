# Guided Performance Review Of A Dashboard Route

## Context

The dashboard route now has enough moving parts to need a structured performance review. Rendering, async refresh, derived UI state, and route shape can all influence user experience, but they do not all deserve the same fix.

## Objective

Walk through a performance review that separates initial-load cost, steady-state interaction cost, and reactive design cost before choosing optimizations.

## Core Idea

Start with one slow path at a time. Profile the initial route load. Then profile one repeated interaction such as filtering or opening the detail drawer. Name the hot path and the likely owner. Only then should the review choose whether the right optimization is render trimming, signal or stream refactoring, route splitting, or deferred rendering.

This order matters because performance reviews go off track when every expensive-looking idea gets mixed together. A route can have a real render bottleneck and still not need bundle work. It can have heavy initial load and still not need state refactoring. The review needs to keep those categories distinct.

## Example

Imagine the dashboard initially loads summary cards, table logic, detail-drawer code, and chart helpers even though the user only needs the summary and list first. Later, typing in the filter input still rerenders expensive derived formatting. A good review would treat those as two separate bottlenecks and choose two smaller fixes rather than one sweeping rewrite.

## Mistakes To Avoid

- Proposing a major architecture change because several smaller bottlenecks share the same route.
- Using bundle splitting to avoid fixing an obvious hot path in repeated interaction.
- Treating a faster trace as success when the complexity increase is larger than the user-facing gain.

## Review Prompt

If a route has one initial-load bottleneck and one repeated-interaction bottleneck, how would you keep the optimization plan from collapsing them into one vague "performance pass"?