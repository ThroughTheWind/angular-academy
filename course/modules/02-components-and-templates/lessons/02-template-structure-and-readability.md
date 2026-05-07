# Template Structure And Readability

## Context

Angular templates become difficult quickly when markup, semantics, visual structure, and UI behavior are all mixed without intention.

## Objective

Teach how to keep templates readable as UI complexity grows.

## Core Idea

Readable templates are built from semantic HTML, predictable structure, and restrained inline logic. The goal is to make the view easy to inspect and easy to change.

## Example

A profile-card template should communicate hierarchy clearly through headings, sections, lists, and buttons rather than burying meaning in generic containers and dense inline expressions.

## Mistakes To Avoid

- Treating `<div>` as the default for every piece of markup.
- Putting too much logic into the template instead of clarifying structure first.
- Letting template formatting hide the real UI hierarchy.

## Review Prompt

Explain why semantic markup and template readability matter even before accessibility becomes a dedicated module.