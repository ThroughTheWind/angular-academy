# Components, Templates, and Styles

## Context

The first Angular code most learners write is a component, but the harder part is deciding what belongs in the component class, the template, and the stylesheet.

## Objective

Teach how components, templates, bindings, and styles work together.

## Core Idea

Angular components separate concerns on purpose. State and behavior live in the class, rendering rules live in the template, and visual rules live in styles. Good Angular code keeps those boundaries intentional.

## Mistakes To Avoid

- Putting layout decisions into TypeScript.
- Using template expressions for complex business logic.
- Ignoring inputs and outputs as soon as more than one component exists.

## Review Prompt

Describe how interpolation, property binding, event binding, and inputs or outputs fit together in a small component tree.