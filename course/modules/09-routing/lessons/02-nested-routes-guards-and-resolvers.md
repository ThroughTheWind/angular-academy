# Nested Routes, Guards, And Resolvers

## Context

Once an application has more than a few screens, learners need to decide how child routes should inherit context, when access should be blocked, and when data should be prepared before the screen renders.

## Objective

Teach what nested routes, guards, and resolvers are responsible for and how to keep those responsibilities separate.

## Core Idea

Nested routes express screen hierarchy. Guards decide whether navigation may proceed. Resolvers prepare route-level data so the screen can start with what it needs. These tools are useful when they protect clarity. They become harmful when they absorb logic that belongs in the feature itself.

## Example

A project area might have nested routes for overview, settings, and members. An auth guard can block access to the whole area, while a resolver can prepare the project record before the detail route activates. The routed component still owns how that data is presented once navigation succeeds.

## Mistakes To Avoid

- Putting presentation logic or heavy business rules inside guards and resolvers.
- Using nested routes when the screens do not actually share hierarchy.
- Making resolvers responsible for every data concern instead of only route-readiness concerns.

## Review Prompt

What questions help you decide whether a concern belongs in a guard, a resolver, or the routed feature itself?