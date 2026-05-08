# Implementation Backlog

This file is the execution source of truth for building Angular Academy from repository scaffold to full course delivery.

It mirrors the existing roadmap, but turns it into concrete, trackable work with status, dependencies, and definition-of-done rules.

## Status Legend

- `[x]` done
- `[~]` in progress
- `[>]` ready next
- `[ ]` backlog
- `[!]` blocked by dependency

## Current Baseline

The following groundwork is already complete:

- `[x]` initialize the git repository
- `[x]` create the root workspace contract: `package.json`, `pnpm-workspace.yaml`, `.node-version`, `.editorconfig`, `.gitignore`, `.gitattributes`
- `[x]` add contributor and AI guidance under `.github/`
- `[x]` define the curriculum, learning paths, setup guide, and authoring guide under `docs/`
- `[x]` seed reusable module templates under `course/modules/_templates/`
- `[x]` seed the first two modules: `00-prerequisites` and `01-angular-foundations`
- `[x]` reserve the first checkpoint app and first exercise set
- `[x]` add repository validation with `tools/validate-course.mjs` and wire it into `pnpm validate`

## Operating Rules

Use these rules to keep implementation moving cleanly end to end:

1. Update this backlog in the same change that materially advances or reorders work.
2. Do not start a later milestone if the current one is missing its exit criteria.
3. Keep work sliced vertically: docs, lesson artifacts, exercise surface, and validation should move together.
4. Avoid speculative abstractions in `packages/` until at least two real consumers justify them.
5. Treat Angular 21 as the default baseline unless a task explicitly teaches migration or compatibility.
6. Keep Angular-specific platform coverage explicit: do not collapse testing layers, SSR modes, or performance tradeoffs into catch-all module titles.

## Definition Of Done

### Module Done

A module is not done until it has:

- `module.yaml` with complete metadata
- `README.md` with scope and exit criteria
- at least one concept lesson
- at least one guided implementation lesson
- at least one exercise brief
- at least one reviewed solution note
- at least one gotchas or debugging note
- references aligned with `docs/CURRICULUM.md` and `docs/LEARNING_PATHS.md`

### Exercise Set Done

An exercise set is not done until it has:

- a learner-facing brief
- a starter surface
- a reviewed solution surface
- acceptance criteria
- common pitfalls
- validation notes or automated checks

### Checkpoint App Done

A checkpoint or capstone app is not done until it has:

- an Angular 21 project scaffold
- a clear teaching scope in `README.md`
- the features needed by the linked modules
- at least basic build and validation coverage
- follow-up tasks captured for anything intentionally deferred

### Infrastructure Task Done

An infrastructure task is not done until it has:

- docs updated where relevant
- validation updated where relevant
- the backlog status updated

## Delivery Milestones

## Milestone 0: Foundation Platform

Goal: establish the repository contract and content model.

- `[x]` initialize git and root workspace files
- `[x]` add AI instructions and prompts
- `[x]` define curriculum and authoring docs
- `[x]` create module templates
- `[x]` seed the first modules
- `[x]` add baseline validation

Exit criteria:

- root structure is stable
- contributors know where new work belongs
- the validator can catch missing module artifacts

## Milestone 1: Beginner Path Delivery

Goal: complete the first learnable slice from prerequisites through basic Angular UI construction.

### Core Scope

- `[x]` harden `00-prerequisites` into a complete module
- `[x]` harden `01-angular-foundations` into a complete module
- `[x]` create `02-components-and-templates`
- `[x]` create `03-bindings-and-control-flow`
- `[x]` create `04-styling-and-ui-structure`
- `[x]` turn `exercises/01-components/` into a runnable starter and solution pair
- `[x]` scaffold `apps/checkpoint-todo/` as a real Angular 21 checkpoint application

### Supporting Scope

- `[x]` add module-level completion checklists where missing
- `[x]` extend validation to enforce lesson and exercise minimum counts more explicitly
- `[x]` document the author workflow for creating a new module from templates

Exit criteria:

- modules `00` through `04` satisfy module done criteria
- the first exercise set is runnable and teachable
- the first checkpoint app builds and matches the foundations sequence
- a contributor can add a new beginner module without guessing the process

## Milestone 2: Core Application Building Delivery

Goal: move from component basics to real application structure.

### Modules

- `[x]` create `05-directives-and-pipes`
- `[x]` create `06-dependency-injection-and-services`
- `[x]` create `07-http-and-data-access`
- `[x]` create `08-forms`
- `[x]` create `09-routing`

### Exercises And Apps

- `[x]` add a services and DI exercise set
- `[x]` add an HTTP and data-access exercise set
- `[x]` add a forms exercise set
- `[x]` add a routing exercise set
- `[x]` scaffold the phase 2 CRUD checkpoint app

### Supporting Scope

- `[x]` add validation for module prerequisites and checkpoint references
- `[x]` add contributor guidance for exercise starter and solution parity

Exit criteria:

- modules `05` through `09` are complete
- the CRUD-style checkpoint app covers DI, HTTP, forms, and routing coherently
- learners can build a multi-view Angular app with clear data flow

## Milestone 3: Reactivity, Rendering, And Performance Delivery

Goal: teach the Angular topics that separate intermediate developers from strong Angular engineers.

### Modules

- `[x]` create `10-lifecycle-and-debugging`
- `[x]` create `11-change-detection`
- `[x]` create `12-rxjs-foundations`
- `[x]` create `13-rxjs-advanced`
- `[x]` create `14-signals-and-rxjs-interop`
- `[x]` create `15-performance`

### Exercises And Apps

- `[x]` add a shared debugging, lifecycle, and profiling lab for modules `10` and `11`
- `[ ]` add an RxJS operator and cancellation exercise set
- `[ ]` add a signals versus RxJS decision exercise set
- `[ ]` scaffold the phase 3 dashboard or real-time app

### Supporting Scope

- `[x]` define the phase 3 dashboard app scope and initial profiling checklist so the shared lab can map to a later runnable surface
- `[ ]` add validation for required tradeoff coverage in change-detection, RxJS, signals, and performance modules
- `[x]` add a profiling, bundle-analysis, and rendering-review checklist for sample apps

Exit criteria:

- modules `10` through `15` are complete
- the course clearly teaches change detection, RxJS, signals, and performance as first-class topics
- the phase 3 app includes profiling, rendering-cost, and bundle-shaping discussions

## Milestone 4: Platform And Delivery

Goal: teach the production-facing Angular surface, including testing layers, rendering delivery, and platform operations.

### Modules

- `[x]` create `16-angular-testing-foundations`
- `[x]` create `17-end-to-end-and-quality-automation`
- `[x]` create `18-accessibility-and-ux-quality`
- `[x]` create `19-ssr-prerender-and-hydration`
- `[x]` create `20-auth-and-application-security`
- `[x]` create `21-delivery-pwa-and-operations`
- `[x]` create `22-i18n-and-localization`

### Exercises And Apps

- `[>]` add testing exercises across unit, component, router, HTTP, async, and signals flows
- `[ ]` add end-to-end and release-confidence exercises across user journeys, accessibility assertions, and SSR smoke checks
- `[ ]` add accessibility review exercises
- `[ ]` add SSR, prerender, and hydration debugging exercises
- `[ ]` scaffold the platform-focused application slice with SSR, transfer state, and browser-server boundary examples

### Supporting Scope

- `[x]` document the default testing baseline: Vitest for unit and component coverage, Playwright for end-to-end coverage
- `[ ]` extend CI to run unit and component tests plus end-to-end smoke coverage once testing modules land
- `[x]` define the phase 4 platform app scope so SSR and hydration modules have a concrete future runnable surface
- `[x]` define accessibility, SSR, performance, and localization acceptance checks for production-facing examples

Exit criteria:

- modules `16` through `22` are complete
- testing clearly distinguishes unit, component, integration, and end-to-end coverage
- SSR, prerendering, and hydration are taught as practical production concerns, not as optional trivia
- accessibility, auth, localization, and delivery concerns appear in runnable examples

## Milestone 5: Senior And Master-Level Delivery

Goal: finish the path from capable Angular developer to senior-level architectural judgment.

### Modules

- `[ ]` create `23-state-management-tradeoffs`
- `[ ]` create `24-library-design-and-cdk`
- `[ ]` create `25-migrations-and-upgrades`
- `[ ]` create `26-observability-and-budgeting`
- `[ ]` create `27-enterprise-capstone`

### Exercises And Apps

- `[ ]` add architecture review exercises
- `[ ]` add migration planning exercises
- `[ ]` add observability and performance-budget exercises
- `[ ]` deliver the final enterprise capstone app

### Supporting Scope

- `[ ]` define capstone review criteria
- `[ ]` add contributor guidance for advanced architecture, Angular CDK, and tradeoff-driven content

Exit criteria:

- modules `23` through `27` are complete
- the capstone combines routing, forms, RxJS, signals, SSR, testing, localization, and performance review
- the repository teaches not only APIs, but also operational and architectural decision-making

## Cross-Cutting Workstreams

These run across milestones and should be advanced in small slices.

### Validation And Tooling

- `[x]` validate required module artifact presence
- `[x]` validate link integrity across docs and modules
- `[x]` validate required lesson and exercise counts per module
- `[x]` validate runnable exercise projects once starter apps exist
- `[x]` validate checkpoint app build health in CI
- `[ ]` validate testing-layer expectations once testing modules land
- `[ ]` validate SSR, prerender, and production acceptance criteria once platform modules land

### Author Workflow

- `[x]` document the module creation workflow end to end
- `[x]` document the exercise creation workflow end to end
- `[x]` create a release checklist for phase-complete milestones
- `[x]` define how curriculum changes should be reviewed against Angular version drift

### Publishing And Delivery Model

- `[ ]` decide whether to keep Markdown-only delivery or add a docs-site/export layer
- `[ ]` define versioned release notes for course revisions
- `[ ]` define how checkpoint apps and exercises are presented to learners externally

## Next 10 Execution Items

Use this queue for immediate implementation unless a blocking issue appears.

1. `[x]` create module `18-accessibility-and-ux-quality`
2. `[x]` define the phase 4 platform app scope
3. `[x]` create module `19-ssr-prerender-and-hydration`
4. `[x]` add production acceptance checks for platform-facing examples
5. `[x]` create module `20-auth-and-application-security`
6. `[x]` create module `21-delivery-pwa-and-operations`
7. `[x]` create module `22-i18n-and-localization`
8. `[>]` add the first testing exercise slice across unit, component, router, HTTP, async, and signals coverage
9. `[ ]` add the first end-to-end and release-confidence exercise slice
10. `[ ]` scaffold the platform-focused application slice with SSR, transfer state, and browser-server boundary examples

## Blockers And Risk Rules

- If Angular version guidance changes, update the version baseline before adding more code samples.
- If a module starts drifting into multiple major topics, split it before adding exercises.
- If testing guidance starts mixing unit, component, integration, and end-to-end concerns, split the learning surface before adding more artifacts.
- If a sample app requires shared code too early, duplicate first and abstract later.
- If SSR coverage lacks real hydration failure modes, add the debugging lab before expanding more platform content.
- If the validator becomes noisy, fix the rules before expanding it further.