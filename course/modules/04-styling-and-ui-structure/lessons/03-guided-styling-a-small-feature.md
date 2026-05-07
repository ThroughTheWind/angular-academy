# Guided Styling A Small Feature

## Context

The learner now understands components, templates, bindings, and control flow. The next practical step is to shape a small feature so it looks intentional and remains easy to change.

## Objective

Guide the learner through styling a small Angular feature while keeping ownership and structure clear.

## Core Idea

Styling should reinforce component structure, not fight it. The learner should decide what the markup is communicating, what the layout needs to do, and which styles belong to the component that owns the view.

## Guided Walkthrough

1. Choose a small feature such as a task card, profile card, or status panel.
2. Review the markup and confirm the structure is already meaningful before styling it.
3. Add component-local styles for spacing, alignment, and state cues.
4. Adjust layout so the feature remains readable at smaller widths.
5. Review whether any style rule is trying to compensate for a markup or component-boundary problem.
6. Stop and refactor structure before adding more styles if the UI still feels confused.

## Mistakes To Avoid

- Adding styles until the UI looks acceptable without understanding why it works.
- Using CSS to hide unclear markup structure.
- Spreading responsibility for one small feature across too many style locations.

## Review Prompt

Explain how you decided which styles belonged to the component and which problems needed structural changes first.