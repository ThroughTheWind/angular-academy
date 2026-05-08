# Angular Academy

Angular Academy is a repository-first Angular 21 course platform designed to move a learner from prerequisites through production-focused Angular design, testing, performance, and delivery work.

The repository teaches current Angular defaults and tradeoffs first: standalone APIs, built-in control flow, signals, RxJS interop, routing, forms, testing, accessibility, SSR, hydration, and performance.

If you are here to learn, start with these three documents before opening random folders:

1. [docs/SETUP.md](docs/SETUP.md) for local tooling.
2. [docs/LEARNING_PATHS.md](docs/LEARNING_PATHS.md) to choose the right sequence.
3. [docs/CURRICULUM.md](docs/CURRICULUM.md) to see the full phase and module map.

After that, begin with [course/modules/00-prerequisites/README.md](course/modules/00-prerequisites/README.md) or the first module your chosen path tells you to focus on.

## Goals

- Provide a clear learning path from prerequisites through advanced Angular architecture.
- Keep every topic tied to lessons, exercises, and runnable code.
- Make the repository easy to evolve with AI assistance without losing consistency.
- Treat Angular mastery as a combination of fundamentals, debugging skill, architecture judgment, and production readiness.

## How To Use This Repository Effectively

Use the repository in this order:

1. Set up the toolchain with [docs/SETUP.md](docs/SETUP.md).
2. Pick the right route through the material in [docs/LEARNING_PATHS.md](docs/LEARNING_PATHS.md).
3. Work through the module directories in [course/modules/](course/modules/) in numeric order unless your learning path says to skim or skip a section.
4. Use the exercise hub in [exercises/README.md](exercises/README.md) to find the right starter and solution workspace for the topic you just studied.
5. Use the checkpoint app hub in [apps/README.md](apps/README.md) when you need a phase-level integration surface instead of an isolated exercise.
6. Run package-level commands while learning day to day, and reserve `pnpm validate` for a full repository check.

The repository is designed so each layer reinforces the next one:

- module lessons explain the idea and common failure modes
- exercise sets force you to make tradeoffs in runnable Angular workspaces
- checkpoint apps combine multiple modules into a more realistic feature surface
- solutions and notes let you compare reasoning after you have attempted the work yourself

## Learner Flow

- Start with [course/modules/00-prerequisites/README.md](course/modules/00-prerequisites/README.md), then continue through the numbered modules in [course/modules/](course/modules/).
- Phase 1 foundations lead into the first component-focused exercise work and the [Checkpoint Todo app](apps/checkpoint-todo/README.md).
- Phase 2 application-building modules lead into the service, HTTP, forms, and routing exercise sets plus the [Phase 2 CRUD checkpoint](apps/phase-2-crud/README.md).
- Phase 3 currently uses module content plus the shared [debugging and profiling lab](course/labs/03-debugging-and-profiling/README.md) while the next checkpoint app remains a scoped plan.
- Phase 4 continues with testing, end-to-end, and accessibility exercises today, while the broader platform app remains a scoped plan until its teaching surface is ready.
- Phase 5 direction is documented in [docs/CURRICULUM.md](docs/CURRICULUM.md) and represents the later senior-level capstone arc rather than a runnable workspace today.

## Quick Navigation

- [docs/SETUP.md](docs/SETUP.md): install the supported Node and pnpm versions and prepare the local environment.
- [docs/LEARNING_PATHS.md](docs/LEARNING_PATHS.md): choose the primary path or a faster track based on your background.
- [docs/CURRICULUM.md](docs/CURRICULUM.md): review the complete phase and module sequence.
- [course/modules/](course/modules/): open the actual module overviews, lessons, exercise briefs, solution notes, and completion checklists.
- [exercises/README.md](exercises/README.md): browse all runnable exercise sets from one page.
- [apps/README.md](apps/README.md): browse current checkpoint apps and planned future app surfaces.
- [course/labs/03-debugging-and-profiling/README.md](course/labs/03-debugging-and-profiling/README.md): use the shared Phase 3 lab for debugging and performance work.

## What Is Runnable Today

- Two checkpoint apps are ready now: [apps/checkpoint-todo/README.md](apps/checkpoint-todo/README.md) and [apps/phase-2-crud/README.md](apps/phase-2-crud/README.md).
- Eight exercise sets are ready now in [exercises/README.md](exercises/README.md), covering components, services, HTTP, forms, routing, testing, end-to-end automation, and accessibility.
- The next checkpoint surfaces for Phase 3 and Phase 4 are documented in [apps/README.md](apps/README.md) but are not scaffolded Angular workspaces yet.

## Local Workflow

Install dependencies once:

```bash
pnpm install
```

Use a specific package while learning:

```bash
pnpm --filter <package-name> start
```

Run the full repository validation when you want to verify docs, links, and runnable workspaces together:

```bash
pnpm validate
```

For most learners, package-level build or test commands from the relevant exercise or app README are the fastest feedback loop. Full-root validation is more useful at phase checkpoints or before contributing changes.

## Repository Layout

- `docs/` contains the curriculum, learning paths, setup instructions, and authoring rules.
- `course/modules/` contains the module overviews, lessons, exercise briefs, solution notes, and completion checklists.
- `exercises/` contains runnable starter and solution projects for hands-on practice.
- `apps/` contains checkpoint Angular applications and scoped plans for later phase apps.
- `course/labs/` contains shared labs that cut across multiple modules.
- `docs/IMPLEMENTATION_BACKLOG.md` tracks execution order, status, and milestone exit criteria.
- `packages/` contains shared teaching utilities only when reuse becomes necessary.
- `.github/` contains AI instructions, reusable prompts, workflows, and collaboration templates.

## Baseline Versions

- Angular: 21.x
- Node.js: 22.12+ or 24.x
- TypeScript: 5.9.x
- RxJS: 7.x
- Package manager: pnpm 10+

## Validation

Once dependencies are installed, run:

```bash
pnpm validate
```

This validates course metadata, markdown links, and the current runnable-workspace baseline.

For implementation sequencing and current status, use [docs/IMPLEMENTATION_BACKLOG.md](docs/IMPLEMENTATION_BACKLOG.md) as the source of truth.

## Contributing And Authoring

If you are improving the course rather than consuming it as a learner, start with these documents:

- [docs/README.md](docs/README.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
- [docs/MODULE_WORKFLOW.md](docs/MODULE_WORKFLOW.md)
- [docs/EXERCISE_WORKFLOW.md](docs/EXERCISE_WORKFLOW.md)
- [docs/PHASE_RELEASE_CHECKLIST.md](docs/PHASE_RELEASE_CHECKLIST.md)
- [docs/IMPLEMENTATION_BACKLOG.md](docs/IMPLEMENTATION_BACKLOG.md)