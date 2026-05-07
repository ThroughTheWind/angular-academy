# Why Services Exist

## Context

Once a feature has several components, learners often keep pushing data shaping, filtering, state coordination, and side effects into components because it is the only place they know how to work.

## Objective

Teach the practical problem services solve and why Angular uses dependency injection to supply those services where they are needed.

## Core Idea

Services exist to own work that should not be trapped inside one component instance. Dependency injection gives Angular a controlled way to provide those collaborators without forcing every component to create and wire them manually. The question is not "should I use a service" but "what responsibility am I trying to give a stable owner?"

## Example

A task board component might initially filter tasks, persist a draft filter, and compute summary counts itself. As soon as that same logic is needed in more than one surface or has its own state lifecycle, a service becomes a better owner than the component.

## Mistakes To Avoid

- Creating a service only because the component file feels long, without naming the responsibility that is moving.
- Treating services as global utility buckets that mix unrelated concerns.
- Assuming every piece of shared logic must become an injectable service.

## Review Prompt

Describe one responsibility that should stay in a component and one responsibility that becomes clearer when owned by a service.