# Choosing A Form Approach

## Context

Angular offers more than one way to work with forms, and beginners often either memorize one approach blindly or switch approaches without understanding why the form changed shape.

## Objective

Teach how to choose between template-driven and reactive forms based on the feature's complexity, validation needs, and maintenance cost.

## Core Idea

Template-driven forms work well when the form is simple and the template remains readable. Reactive forms become more useful as form state, validation, conditional controls, or testing needs become more explicit. The decision is not ideological; it is about how much control the feature needs.

## Example

A simple profile-preferences form with a few straightforward fields may stay easy to understand as a template-driven form. A multi-step editor with conditional fields, cross-field validation, and submission states often benefits from reactive forms because the control model needs a clearer home.

## Mistakes To Avoid

- Choosing reactive forms only because they sound more advanced.
- Keeping a growing complex form template-driven long after the template becomes hard to reason about.
- Treating the form choice as permanent even when the feature has changed.

## Review Prompt

What feature signals would make you move from a simpler form setup to a more explicit reactive form model?