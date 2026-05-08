# Guided Refactor: A Mixed Reactive Feature

## Context

The Phase 3 dashboard now has enough moving parts to show why one reactive model is rarely sufficient by itself. The goal is no longer just to make the code reactive. The goal is to make state ownership easier to explain.

## Objective

Walk through a refactor that leaves transport and concurrency in RxJS while moving local and derived UI state into signals.

## Core Idea

Start by naming which state is external and time-based, and which state is local and derivable. Then choose the smallest interop boundary that lets each model do its own job well. The strongest design usually converts at a stable seam, not at every method call or template binding.

This matters because mixed reactive features can degrade into a maze of Subjects, signals, effects, and operator chains that all update one another. A good refactor removes unnecessary translation and makes it easier to ask which layer owns selection, derived summaries, refresh state, and detail loading.

## Example

Imagine the dashboard keeps refresh state, selected row, drawer visibility, summary calculations, and detail loading status inside one RxJS-heavy store. A focused refactor might keep data acquisition and recovery in streams, convert the stable results into a signal, derive summary cards with computed values, and keep selected-row and drawer state as local signals near the route boundary.

## Mistakes To Avoid

- Moving everything into signals and then rebuilding stream behavior with effects.
- Keeping every signal inside a central service when the state only matters to one routed surface.
- Introducing interop helpers before deciding whether the boundary is actually stable.

## Review Prompt

If a feature mixes polling data, selected-row state, and computed summary counts, which of those should share a reactive model and which ones should not?