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

- `[ ]` create `05-directives-and-pipes`
- `[ ]` create `06-dependency-injection-and-services`
- `[ ]` create `07-http-and-data-access`
- `[ ]` create `08-forms`
- `[ ]` create `09-routing`

### Exercises And Apps

- `[ ]` add a services and DI exercise set
- `[ ]` add an HTTP and data-access exercise set
- `[ ]` add a forms exercise set
- `[ ]` add a routing exercise set
- `[ ]` scaffold the phase 2 CRUD checkpoint app

### Supporting Scope

- `[ ]` add validation for module prerequisites and checkpoint references
- `[ ]` add contributor guidance for exercise starter and solution parity

Exit criteria:

- modules `05` through `09` are complete
- the CRUD-style checkpoint app covers DI, HTTP, forms, and routing coherently
- learners can build a multi-view Angular app with clear data flow

## Milestone 3: Reactivity, Rendering, And Performance Delivery

Goal: teach the Angular topics that separate intermediate developers from strong Angular engineers.

### Modules

- `[ ]` create `10-lifecycle-and-debugging`
- `[ ]` create `11-change-detection`
- `[ ]` create `12-rxjs-foundations`
- `[ ]` create `13-rxjs-advanced`
- `[ ]` create `14-signals-and-rxjs-interop`
- `[ ]` create `15-performance`

### Exercises And Apps

- `[ ]` add a debugging and lifecycle lab
- `[ ]` add an RxJS operator and cancellation exercise set
- `[ ]` add a signals versus RxJS decision exercise set
- `[ ]` scaffold the phase 3 dashboard or real-time app

### Supporting Scope

- `[ ]` add validation for required tradeoff coverage in change-detection, RxJS, and signals modules
- `[ ]` add a performance review checklist for sample apps

Exit criteria:

- modules `10` through `15` are complete
- the course clearly teaches change detection, RxJS, signals, and performance as first-class topics
- the phase 3 app includes profiling and rendering-cost discussions

## Milestone 4: Platform And Delivery Delivery

Goal: teach the production-facing Angular surface.

### Modules

- `[ ]` create `16-testing`
- `[ ]` create `17-accessibility-and-ux-quality`
- `[ ]` create `18-ssr-and-hydration`
- `[ ]` create `19-auth-and-application-security`
- `[ ]` create `20-delivery-and-operations`

### Exercises And Apps

- `[ ]` add testing exercises across units, components, and async flows
- `[ ]` add accessibility review exercises
- `[ ]` add SSR and hydration debugging exercises
- `[ ]` scaffold the platform-focused application slice with SSR enabled

### Supporting Scope

- `[ ]` extend CI to build at least one Angular app once the first runnable app exists
- `[ ]` define accessibility and SSR acceptance checks for production-facing examples

Exit criteria:

- modules `16` through `20` are complete
- SSR and hydration are taught as practical production concerns, not as optional trivia
- testing, accessibility, auth, and deployment concerns appear in runnable examples

## Milestone 5: Senior And Master-Level Delivery

Goal: finish the path from capable Angular developer to senior-level architectural judgment.

### Modules

- `[ ]` create `21-state-management-tradeoffs`
- `[ ]` create `22-library-design`
- `[ ]` create `23-migrations-and-upgrades`
- `[ ]` create `24-observability-and-budgeting`
- `[ ]` create `25-enterprise-capstone`

### Exercises And Apps

- `[ ]` add architecture review exercises
- `[ ]` add migration planning exercises
- `[ ]` add observability and performance-budget exercises
- `[ ]` deliver the final enterprise capstone app

### Supporting Scope

- `[ ]` define capstone review criteria
- `[ ]` add contributor guidance for advanced architecture lessons and tradeoff-driven content

Exit criteria:

- modules `21` through `25` are complete
- the capstone combines routing, forms, RxJS, signals, SSR, testing, and performance review
- the repository teaches not only APIs, but also operational and architectural decision-making

## Cross-Cutting Workstreams

These run across milestones and should be advanced in small slices.

### Validation And Tooling

- `[~]` validate required module artifact presence
- `[>]` validate link integrity across docs and modules
- `[>]` validate required lesson and exercise counts per module
- `[ ]` validate runnable exercise projects once starter apps exist
- `[ ]` validate checkpoint app build health in CI

### Author Workflow

- `[>]` document the module creation workflow end to end
- `[ ]` document the exercise creation workflow end to end
- `[ ]` create a release checklist for phase-complete milestones
- `[ ]` define how curriculum changes should be reviewed against Angular version drift

### Publishing And Delivery Model

- `[ ]` decide whether to keep Markdown-only delivery or add a docs-site/export layer
- `[ ]` define versioned release notes for course revisions
- `[ ]` define how checkpoint apps and exercises are presented to learners externally

## Next 10 Execution Items

Use this queue for immediate implementation unless a blocking issue appears.

1. `[x]` complete `00-prerequisites` with a guided implementation lesson and completion checklist
2. `[x]` complete `01-angular-foundations` with a guided implementation lesson and completion checklist
3. `[x]` create module `02-components-and-templates`
4. `[x]` create module `03-bindings-and-control-flow`
5. `[x]` create module `04-styling-and-ui-structure`
6. `[x]` convert `exercises/01-components/` into a runnable Angular starter/solution pair
7. `[x]` scaffold `apps/checkpoint-todo/` with Angular 21 CLI output and repo-aligned README notes
8. `[x]` expand `tools/validate-course.mjs` to check for missing completion checklists
9. `[x]` add author instructions for creating modules from `course/modules/_templates/`
10. `[x]` add a milestone review checklist for declaring Milestone 1 complete

## Blockers And Risk Rules

- If Angular version guidance changes, update the version baseline before adding more code samples.
- If a module starts drifting into multiple major topics, split it before adding exercises.
- If a sample app requires shared code too early, duplicate first and abstract later.
- If the validator becomes noisy, fix the rules before expanding it further.