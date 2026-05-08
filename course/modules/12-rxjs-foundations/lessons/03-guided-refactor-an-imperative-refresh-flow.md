# Guided Refactor: An Imperative Refresh Flow

## Context

The first RxJS refactor should not begin with a giant operator chain. It should begin with a feature that already feels awkward: duplicated fetch code, nested subscriptions, stale responses, or teardown that nobody clearly owns.

## Objective

Walk through a small refactor that turns an imperative refresh flow into a readable stream with clear ownership, cancellation, and teardown.

## Core Idea

Start by naming the triggers the feature owns. Then collapse repeated async branches into one stream that expresses what should happen when those triggers change. Finally, choose the smallest subscription boundary that makes the result usable in Angular, either through template binding or a single feature-owned subscription.

This order matters because RxJS can hide bad thinking behind compact syntax. If the stream shape is unclear, operators only make the confusion shorter. A good refactor uses RxJS to simplify ownership, not to impress a reviewer with denser code.

## Example

Imagine a dashboard that reloads data on initial route entry, on manual refresh, and when the user changes a filter. The imperative version duplicates request logic in three handlers and manually toggles loading state each time. A focused refactor would define one trigger stream, map it to the current request input, use `switchMap` where latest intent should win, and expose a smaller view-state stream to the template.

## Mistakes To Avoid

- Keeping the old imperative branches alive while adding a second RxJS path beside them.
- Moving every piece of state into one stream even when some UI state should stay local and simple.
- Treating the first readable pipeline as final when a smaller boundary would explain the feature better.

## Review Prompt

If a feature reloads from three different triggers, what clues tell you those branches should collapse into one stream rather than stay as separate imperative handlers?