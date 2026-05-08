# Guided Plan: An End-To-End Slice

## Context

The first browser suite for a feature sets the tone for all later automation. If it is too broad, later contributors will keep piling coverage into the same slow layer. If it is too narrow, it will not justify its own maintenance cost.

## Objective

Walk through how to choose a small, durable set of Playwright journeys for a routed Angular feature.

## Core Idea

Start with the feature paths that would be most embarrassing or expensive to ship broken. Then decide what lower-layer tests should already protect, and keep the browser suite focused on the remaining confidence gap. The result should be a short set of routed flows with clearly different purposes, not a browser clone of the whole feature specification.

This matters because browser suites can become another form of architecture drift. When every concern ends up in Playwright, the suite becomes slower, more brittle, and less trustworthy. A good planning pass keeps the browser layer honest about what it uniquely proves.

## Example

For the CRUD app, one slice might cover list-to-detail navigation, one might cover guarded edit access, and one might cover a create flow with visible success. Those journeys each protect a different risk. They are stronger than a single giant script that tries to cover every page state in one pass.

## Mistakes To Avoid

- Starting with one huge "happy path" that tries to touch every screen.
- Adding duplicate browser journeys because the suite feels too small.
- Writing Playwright steps before deciding which risk the journey is supposed to protect.

## Review Prompt

If you could keep only three Playwright journeys for a routed feature, how would you choose them so each one protects a different release risk?