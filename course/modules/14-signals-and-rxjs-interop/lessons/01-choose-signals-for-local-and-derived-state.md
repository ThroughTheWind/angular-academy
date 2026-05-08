# Choose Signals For Local And Derived State

## Context

After learning RxJS, many Angular learners start treating every changing value as a stream problem. Signals are useful because they give local and derived UI state a smaller, more direct model when the state does not need time-based stream semantics.

## Objective

Teach when writable signals and computed values are a better fit than streams for local component and feature state.

## Core Idea

Signals work well when the feature owns synchronous state that changes over time but does not need subscription-heavy stream composition. Selection state, panel visibility, derived summaries, sort mode, or display-ready view state are common examples. A writable signal represents owned mutable state. A computed signal derives state from other signals without needing manual synchronization.

The important decision rule is ownership and time semantics. If the state represents ongoing external async work, overlap, cancellation, or retry, RxJS usually remains the better model. If the state is local, synchronous, and mostly about keeping derived UI logic readable, signals often simplify the feature.

## Example

A dashboard keeps the selected row, detail drawer visibility, and filtered summary counts in a service with multiple Subjects because that was the only reactive tool introduced earlier. Much of that state is local and derived, not transport-driven. Signals can make those boundaries smaller and easier to read without changing the feature's external async flows.

## Mistakes To Avoid

- Moving external async workflows into signals just because signals feel newer.
- Replacing derived computations with writable signals that need manual syncing.
- Treating signals and RxJS as competing frameworks instead of complementary tools.

## Review Prompt

Which pieces of dashboard state are local and derivable enough that signals would simplify them, and which ones still need stream semantics?