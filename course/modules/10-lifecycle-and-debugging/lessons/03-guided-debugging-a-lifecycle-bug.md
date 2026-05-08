# Guided Debugging A Lifecycle Bug

## Context

Lifecycle knowledge matters most when a bug looks like one thing and is caused by another. Routed Angular features often surface duplicate API activity, stale loading banners, or repeated event handlers when the real problem is duplicated setup or missing teardown.

## Objective

Guide the learner through a debugging sequence that isolates a lifecycle bug without rewriting the whole feature first.

## Core Idea

Start from the symptom, then trace the feature through creation, setup, render, and teardown. If the same side effect starts again on each visit but never stops, the bug is not merely "duplicate data" or "broken HTTP." The failure is that the component lifetime and the side effect lifetime no longer match.

## Example

Imagine a request detail page that starts polling status updates during setup. The user leaves the page and comes back twice. Now the page shows duplicate refreshes and a banner that flashes outdated status. A disciplined debugging flow would confirm how many times setup runs, whether teardown runs at all, and whether the visible symptom disappears once the extra side effects are removed.

## Mistakes To Avoid

- Patching the symptom with guard flags before confirming the root cause.
- Blaming the service layer when the component keeps creating new work without cleaning up old work.
- Expanding the refactor before you can prove a smaller fix works.

## Review Prompt

What observation would convince you that the bug comes from missing teardown rather than incorrect response mapping?