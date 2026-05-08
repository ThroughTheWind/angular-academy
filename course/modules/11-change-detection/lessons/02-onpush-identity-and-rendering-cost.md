# OnPush, Identity, And Rendering Cost

## Context

Once you understand that Angular checks bindings through a component tree, the next question is how to keep that work proportional to the change that actually happened. This is where strategy and identity start to matter.

## Objective

Teach when OnPush reduces rendering cost, how stable identity helps list rendering, and why immutable updates make Angular state changes easier to reason about.

## Core Idea

Default change detection is convenient because Angular will check broadly when application activity occurs. OnPush narrows that surface by making component checks more dependent on meaningful triggers such as input identity changes, local events, async emissions consumed in the component, or explicit marks for check. OnPush is not a magic performance switch. It only helps when component boundaries and state updates are structured clearly.

Identity matters just as much. If a list rebuilds object references unnecessarily, Angular cannot efficiently match old and new items. Stable identity tracking with `@for (...; track item.id)` and updates that replace data predictably keep rendering work smaller and make bugs easier to explain.

## Example

A dashboard sidebar receives a new array every time the user types in a search box because the parent recreates view models in the template. Child components rerender even when most items did not materially change. Moving the derived work out of the hot template path, keeping stable identifiers, and adopting OnPush at the child boundary reduce unnecessary checks without changing the user-facing behavior.

## Mistakes To Avoid

- Adding OnPush while still mutating arrays and objects in place, then blaming Angular when updates look stale.
- Forgetting identity tracking on repeated collections.
- Moving every expression out of the template even when the measured cost is negligible.

## Review Prompt

How would you explain the difference between a component that is checked often and a component that is expensive to check?