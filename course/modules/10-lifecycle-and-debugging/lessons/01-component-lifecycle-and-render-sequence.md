# Component Lifecycle And Render Sequence

## Context

Once an application has routed screens, injected services, and forms, many bugs stop being simple syntax mistakes. The harder question becomes when Angular created the component, when inputs changed, when the view was actually ready, and whether teardown happened when the user left.

## Objective

Teach lifecycle reasoning as an ordering model for understanding what Angular has done so far and what code is safe to run at each step.

## Core Idea

Lifecycle hooks are not a list to memorize for interviews. They are checkpoints in the component's life. They tell you whether Angular is creating an instance, reacting to input changes, rendering a view, or destroying the component. Most lifecycle bugs happen because code ran too early, too late, or never cleaned itself up.

## Example

A detail panel that measures its DOM in `ngOnInit` may read the wrong dimensions because the view is not ready yet. A polling subscription started during setup but never cleaned up may keep running after navigation, which makes later visits look like the service is broken even though the real bug is missing teardown.

## Mistakes To Avoid

- Memorizing hook names without asking what question each one answers.
- Treating `ngOnInit` as the default home for every side effect.
- Forgetting that cleanup is part of the lifecycle, not optional polish.

## Review Prompt

When you see stale UI after navigation or after an input change, which lifecycle questions would you ask before touching the code?