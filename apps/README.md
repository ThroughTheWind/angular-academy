# Checkpoint Apps

Checkpoint apps are the integration surfaces for the course. Use them after a block of modules when you need to combine multiple Angular topics inside one feature instead of practicing them in isolation.

## How To Use A Checkpoint App

1. Finish the related module block in [../docs/CURRICULUM.md](../docs/CURRICULUM.md).
2. Review the app README so you understand the teaching goals before you start changing code.
3. Run the app package directly with `pnpm --filter <package-name> start`.
4. Use the app to consolidate the phase, not to replace the earlier module and exercise work.

## Available Now

### [Checkpoint Todo](checkpoint-todo/README.md)

- Best after the Phase 1 foundations path and early component-focused work in [../exercises/README.md](../exercises/README.md).
- Focus: standalone components, bindings, inputs and outputs, built-in control flow, and styling ownership.
- Package: `checkpoint-todo`
- Commands: `pnpm --filter checkpoint-todo start`, `pnpm --filter checkpoint-todo build`

### [Phase 2 CRUD Checkpoint](phase-2-crud/README.md)

- Best after the Phase 2 application-building modules and the services, HTTP, forms, and routing exercise sets in [../exercises/README.md](../exercises/README.md).
- Focus: service boundaries, HTTP bootstrap loading, reactive forms, route structure, guards, and resolvers.
- Package: `phase-2-crud`
- Commands: `pnpm --filter phase-2-crud start`, `pnpm --filter phase-2-crud build`
- Follow-up practice: the testing, end-to-end, and accessibility exercise sets extend this feature surface rather than introducing a separate app.

### [Phase 4 Platform App](phase-4-platform/README.md)

- Best after the Phase 4 platform-facing modules covering accessibility, SSR, hydration, authentication, delivery, and localization.
- Focus: route-level render choices, browser-only session boundaries, public runtime config, and locale-aware catalog and account surfaces.
- Package: `phase-4-platform`
- Commands: `pnpm --filter phase-4-platform start`, `pnpm --filter phase-4-platform build`

## Planned Later

These pages are intentionally discoverable because they define the upcoming teaching surface, but they are not runnable Angular workspaces yet.

### [Phase 3 Dashboard Scope](phase-3-dashboard/README.md)

- Planned Phase 3 integration surface for lifecycle reasoning, change detection, RxJS, signals, and performance work.
- Use it as a scope guide while working through the shared [Phase 3 debugging and profiling lab](../course/labs/03-debugging-and-profiling/README.md).
- Status: planned, not scaffolded.
