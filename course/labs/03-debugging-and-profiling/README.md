# Phase 3 Lab: Debugging And Profiling A Dashboard Regression

This lab is the shared practical surface for module `10-lifecycle-and-debugging` and module `11-change-detection`. It combines lifecycle reasoning, cleanup analysis, render diagnostics, and focused optimization decisions around one Angular feature instead of treating those topics as separate thought exercises.

## Target Outcome

Investigate a dashboard route that shows both a lifecycle regression and a rendering-cost regression. Your goal is to explain how you would isolate the failures, prove which symptoms belong to timing and cleanup, prove which symptoms belong to change-detection cost, and propose the smallest defensible repair plan.

## Scenario

An analytics dashboard includes a filter toolbar, summary cards, a results table, and a detail drawer that opens from the list. Reviewers report four symptoms:

- typing in the filter input makes the dashboard feel increasingly slow
- opening and closing the detail drawer after route changes causes duplicate refresh activity
- summary cards rerender even when the active change only affects list rows
- returning to the route sometimes shows stale status text before the next refresh finishes

You are not asked to redesign the application. You are asked to narrow the problem, explain ownership boundaries, and choose the smallest fix set that addresses the real causes.

## Required Deliverable

Write one investigation note with six parts:

1. reproduction path
2. symptom inventory
3. lifecycle and cleanup hypothesis
4. render-cost hypothesis
5. minimal change set
6. retest plan

## Constraints

- Start from the observable symptoms, not from a preferred architecture.
- Separate lifecycle failures from render-cost failures before proposing a fix.
- Use Angular-specific evidence such as component boundaries, input identity, template work, repeated list tracking, or teardown ownership.
- Keep the first change set narrow enough that a reviewer could validate it in one pass.

## Acceptance Criteria

- You identify at least one failure that belongs to setup or teardown ownership.
- You identify at least one failure that belongs to change-detection frequency or cost.
- You explain which component boundary or route transition exposes each issue.
- You propose a minimal repair plan that addresses both categories without rewriting the whole state flow.
- You define focused retests that would prove each fix worked.

## Likely Pitfalls

- Blaming the service layer for duplicate activity before checking whether component setup runs more than once.
- Reaching for OnPush before proving whether the expensive work comes from unstable identity, hot template expressions, or overly broad parent updates.
- Treating stale UI and slow UI as one bug when they may come from different ownership boundaries.

## Verification Guidance

The best answer names the first discriminating check for each hypothesis. For example, you might verify whether duplicate refreshes survive a route teardown, then separately verify which components rerender on a filter keystroke and why. A reviewer should be able to follow your reasoning and see why the proposed fixes are smaller than a broad rewrite.

## Runnable Surface Mapping

This lab is designed to map directly onto the planned [Phase 3 dashboard checkpoint scope](../../../apps/phase-3-dashboard/README.md). When that runnable app is scaffolded, the filter toolbar, summary cards, results table, detail drawer, and status banner in that app should expose the same investigative boundaries used here.

## Module Connection

- Module `10-lifecycle-and-debugging` uses this lab to practice timing, cleanup, and symptom-versus-cause reasoning.
- Module `11-change-detection` uses this lab to practice render diagnostics, identity tracking, and measured optimization.