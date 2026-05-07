# 06 Dependency Injection And Services

This module teaches the first real application-structure decision in Angular: when to stop growing component logic and move responsibilities into a service that can be injected where it belongs. The focus is practical service design, not treating services as a dumping ground.

## Focus

- why dependency injection exists
- service boundaries and responsibilities
- provider scope and lifetime
- reducing duplicated or stateful component logic
- keeping business decisions out of templates and reusable UI pieces

## Lessons

- `01-why-services-exist.md`
- `02-providing-services-and-scopes.md`
- `03-guided-refactor-into-a-service.md`

## Exercise

Use the runnable exercise set in [../../../exercises/02-services/README.md](../../../exercises/02-services/README.md) to move queue state, persistence, and derived summary logic into a feature service while preserving the existing component tree.

## Completion Checklist

See `notes/completion-checklist.md` before moving into HTTP and external data access.

## Exit Criteria

The learner can explain what problem a service solves, can choose a reasonable provider scope, and can refactor component logic into a service without hiding ownership or turning the service into an unstructured bucket of methods.