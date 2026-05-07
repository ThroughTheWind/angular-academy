---
description: "Create a new Angular Academy module with metadata, lessons, exercises, solutions, and review scaffolding that fits the repository structure."
---

# Create Module

Create a complete new module for Angular Academy.

## Inputs

- module number and slug
- title
- target phase
- prerequisites
- learning outcomes
- primary Angular topics
- checkpoint relationship, if any

## Output Requirements

- create or update the module directory under `course/modules/`
- add `module.yaml`
- add `README.md`
- add lesson placeholders with numeric ordering
- add exercise and solution placeholders
- add a concise gotchas section
- ensure the module fits the learning path in `docs/CURRICULUM.md`

## Quality Rules

- target Angular 21 unless explicitly told otherwise
- keep the scope coherent for one module
- include at least one lesson that teaches tradeoffs, not only syntax
- include at least one hands-on exercise with acceptance criteria