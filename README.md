# Angular Academy

Angular Academy is a repository-first Angular course platform designed to teach modern Angular from beginner fundamentals to senior-level architecture and delivery practices.

The curriculum targets Angular 21 and teaches current Angular defaults and tradeoffs first: standalone APIs, built-in control flow, signals, RxJS interop, server-side rendering, hydration, routing, forms, testing, and performance.

## Goals

- Provide a clear learning path from prerequisites through advanced Angular architecture.
- Keep every topic tied to lessons, exercises, and runnable code.
- Make the repository easy to evolve with AI assistance without losing consistency.
- Treat Angular mastery as a combination of fundamentals, debugging skill, architecture judgment, and production readiness.

## Repository Layout

- `docs/` contains the curriculum, learning paths, setup instructions, and authoring rules.
- `docs/IMPLEMENTATION_BACKLOG.md` tracks execution order, status, and milestone exit criteria.
- `course/modules/` contains phase and module source content with structured metadata.
- `apps/` contains checkpoint and capstone Angular applications.
- `exercises/` contains starter and solution projects for hands-on practice.
- `packages/` contains shared teaching utilities only when reuse becomes necessary.
- `.github/` contains AI instructions, reusable prompts, workflows, and collaboration templates.

## Initial Scope

The first implementation slice focuses on establishing the repository contract:

1. Root tooling and workspace structure.
2. AI-friendly authoring guidance.
3. Curriculum and authoring documentation.
4. Seed module and exercise templates.

Angular applications and runnable exercises are intentionally added after the content model is stable.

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

This repository will use validation scripts to ensure module metadata and required teaching artifacts stay complete as the course grows.

For implementation sequencing and current status, use `docs/IMPLEMENTATION_BACKLOG.md` as the source of truth.