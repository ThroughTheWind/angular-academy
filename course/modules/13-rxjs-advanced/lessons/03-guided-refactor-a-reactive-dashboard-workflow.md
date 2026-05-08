# Guided Refactor: A Reactive Dashboard Workflow

## Context

The Phase 3 dashboard is where foundational RxJS decisions start colliding. Polling, manual refresh, filter changes, and detail loading all look reasonable alone. The trouble appears when they overlap and the feature no longer has one clear rule for concurrency, retries, or recovery.

## Objective

Walk through a refactor that separates the main workflow into readable reactive boundaries and gives each boundary the right concurrency and recovery rules.

## Core Idea

Start by splitting the feature into distinct workflow questions. Which triggers describe the main dashboard data? Which branch owns detail loading? Which failures should surface locally and which should affect the broader screen state? Only after those questions are explicit should operator choice enter the design.

This is the point where advanced RxJS can either clarify or destroy a codebase. A good refactor creates smaller named streams and explains why each one uses its specific concurrency rule. A bad refactor compresses every rule into one long chain that nobody wants to debug later.

## Example

Imagine the dashboard has a live refresh mode, a manual refresh button, filter changes, and a detail panel that loads extra data. A focused refactor might keep summary polling on one stream with a controlled retry boundary, let manual refresh reuse the same latest-wins data pipeline, and keep detail loading on its own branch so a drawer failure does not reset the whole page.

## Mistakes To Avoid

- Forcing unrelated async concerns into one combined pipeline because it feels more "reactive."
- Mixing polling, manual refresh, and detail loading before the ownership boundaries are named.
- Writing advanced pipelines without naming the business rule each operator is supposed to enforce.

## Review Prompt

If a feature has one screen-level refresh flow and one detail-level load flow, what signs tell you they should stay in separate streams even if they hit the same backend service?