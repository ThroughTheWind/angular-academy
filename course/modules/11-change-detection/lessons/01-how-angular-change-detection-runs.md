# How Angular Change Detection Runs

## Context

Once an Angular application has multiple routed screens, service-backed state, and nested component trees, slow or surprising UI updates are rarely random. The useful question is what caused Angular to check the tree, which bindings were reevaluated, and whether the expensive work was necessary.

## Objective

Teach change detection as a rendering model so the learner can explain why Angular did work instead of treating updates as magic.

## Core Idea

Angular change detection is a binding-check process, not a full DOM rebuild on every event. Angular walks the relevant component tree, reevaluates template bindings, and updates the DOM only where values changed. Performance problems usually come from how often checks run or from how much work each check performs inside templates and child components.

Common triggers include user events, async values consumed by the template, input changes from parents, router-driven component creation, and explicit APIs that mark work for checking. Later modules will add signals and more advanced RxJS flows, but the core question stays the same: why was this part of the tree checked now?

## Example

A product list page filters items as the user types. If the template recomputes the filtered list and formatting work for every keypress, Angular will reevaluate that work on each check. The problem is not that Angular updated the screen. The problem is that the template made each check expensive.

## Mistakes To Avoid

- Thinking a visible repaint automatically means the whole application rerendered.
- Treating change detection as mysterious instead of tracing the trigger.
- Optimizing before identifying whether the cost comes from frequency, template work, or child-tree size.

## Review Prompt

When a component feels slow after a user event, what evidence would tell you whether the issue is too many checks, too much work per check, or both?