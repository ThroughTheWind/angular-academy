# Testing Baseline

Use this document when adding or reviewing automated tests in Angular Academy.

The repository default is:

- Vitest for unit, component, and Angular-aware integration tests
- Playwright for end-to-end and release-confidence browser journeys

This baseline exists to keep new runnable surfaces consistent. It does not mean every project must adopt every tool immediately, but new testing work should move toward this default instead of reintroducing multiple competing stacks.

## Unit And Component Baseline

- prefer Vitest for service logic, component behavior, Angular TestBed tests, router collaboration, HTTP collaboration, async flow checks, and signal-aware feature tests
- use Angular-aware helpers only where the behavior actually depends on Angular collaboration
- keep tests narrow enough that the owning feature question stays obvious
- do not add shared helpers under `packages/shared-testing` until two or more real consumers justify them

## End-To-End Baseline

- prefer Playwright for browser-level flows that prove routing, user journeys, quality gates, and release confidence
- keep end-to-end coverage focused on high-value journeys rather than on re-proving every unit detail through the browser
- treat accessibility assertions, smoke flows, and cross-page confidence as Playwright-level concerns unless a lower layer can answer the same question more readably

## Decision Rules

- choose Vitest when the main question is about logic, component behavior, router collaboration, HTTP collaboration, async ownership, or signal behavior inside one feature boundary
- choose Playwright when the main question is whether a real user journey survives the browser, routing, and page-level integration surface
- do not add a second tool in the same layer without a repository-level decision captured in the backlog
- if a test need looks ambiguous, decide the layer by the question under test before choosing the tool

## Migration Direction

- older or scaffolded surfaces that mention a generic `ng test` script should move toward the Vitest baseline as testing work is added
- do not block curriculum progress waiting for every existing app or exercise to adopt the baseline immediately
- when a runnable app first receives automated tests, update its README to note the chosen testing surface and how it fits the repository baseline