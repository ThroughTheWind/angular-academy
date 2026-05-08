# Solution: Design Concurrency And Recovery Rules

## Recommended Approach

Start by separating the dashboard into workflow branches that can fail or overlap differently. Then choose flattening operators and recovery behavior only after each branch has a named rule. The first goal is clarity of ownership, not maximum compactness.

## Why This Structure Works

Advanced RxJS becomes hard to maintain when a feature collapses unrelated rules into one chain. Polling, manual refresh, filter changes, and detail loading look similar because they all lead to HTTP, but they do not share the same concurrency rule or recovery boundary. A design that names those differences is easier to verify and safer to change.

Once the branches are clear, operator choice becomes defensible. Latest-wins semantics might fit filter-driven summary reloads, while detail loading can stay isolated so a drawer failure does not destabilize the whole dashboard. Retry can sit where it reflects a real recovery choice rather than where it merely hides a flaky endpoint.

## Alternative Valid Choices

Depending on the product rule, a valid solution could queue certain writes, ignore repeated refresh clicks while busy, or split polling and manual refresh even if they end up sharing some lower-level transport logic. The important decision is preserving readability and ownership while matching the real workflow.

## Angular-Specific Judgment

Angular features benefit when RxJS stays aligned with screen boundaries, routed detail flows, and user-visible status ownership. Strong designs do not just use advanced operators correctly. They make it obvious which part of the feature owns overlap, failure, and recovery.