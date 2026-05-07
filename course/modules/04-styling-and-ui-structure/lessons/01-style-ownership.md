# Style Ownership

## Context

Once components and templates are in place, beginners often stop knowing where styling decisions belong and start mixing layout, markup, and behavior concerns together.

## Objective

Teach how to decide whether a style belongs in a component, in shared UI rules, or in the structure of the markup itself.

## Core Idea

Good styling starts with ownership. A component should own styles that are specific to its markup and role. Shared styling should only be introduced when more than one surface truly needs it.

## Example

A task-card component can own spacing, alignment, and state-specific visual cues that belong only to that card, while a broader text scale or layout utility might belong elsewhere once reuse is real.

## Mistakes To Avoid

- Introducing global styles too early because they feel convenient.
- Using TypeScript to control layout that should be handled by markup and CSS.
- Treating style duplication as a bigger problem than unclear ownership.

## Review Prompt

Explain one example of a style that should stay local to a component and one example that could become shared later.