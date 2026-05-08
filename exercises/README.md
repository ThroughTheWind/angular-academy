# Exercise Sets

These exercise sets are the main hands-on Angular workspaces in the repository. Each set includes a learner-facing `starter/` project and a reviewed `solution/` project so you can compare decisions after attempting the work yourself.

## How To Use An Exercise Set

1. Finish the relevant lesson sequence in [../course/modules/](../course/modules/).
2. Open the exercise README for the acceptance criteria and the exact commands.
3. Run the starter workspace and make your changes there first.
4. Compare with the solution only after you can explain your own design choices.
5. Use the package-level build or test commands from the exercise README for fast feedback.

All current exercise sets are part of the root runnable-workspace baseline, so `pnpm validate` now checks the full exercise surface in addition to docs and links.

## Current Exercise Sets

| Exercise set | Best after | Focus | Starter package | Solution package |
| --- | --- | --- | --- | --- |
| [01 Components](01-components/README.md) | Phase 1 modules 02 through 04 | component boundaries, templates, bindings, inputs and outputs, styling responsibilities | `components-exercise-starter` | `components-exercise-solution` |
| [02 Services](02-services/README.md) | Module 06 | service boundaries, dependency injection, provider scope, derived feature state | `services-exercise-starter` | `services-exercise-solution` |
| [03 HTTP](03-http/README.md) | Module 07 | `HttpClient`, data-access boundaries, API-to-UI mapping, loading and error ownership | `http-exercise-starter` | `http-exercise-solution` |
| [04 Forms](04-forms/README.md) | Module 08 | form-model choice, conditional validation, cross-field rules, submit state | `forms-exercise-starter` | `forms-exercise-solution` |
| [05 Routing](05-routing/README.md) | Module 09 | route structure, guards, resolvers, nested routes, routed screen ownership | `routing-exercise-starter` | `routing-exercise-solution` |
| [06 Testing](06-testing/README.md) | Module 16 | Vitest scope decisions, TestBed setup, router and HTTP collaboration, component tests | `testing-exercise-starter` | `testing-exercise-solution` |
| [07 End-To-End](07-end-to-end/README.md) | Module 17 | Playwright journey selection, routed browser confidence, release-risk assertions | `end-to-end-exercise-starter` | `end-to-end-exercise-solution` |
| [08 Accessibility](08-accessibility/README.md) | Module 18 | accessible names, focus recovery, routed feedback semantics, high-value UX repairs | `accessibility-exercise-starter` | `accessibility-exercise-solution` |
| [09 SSR And Hydration](09-ssr/README.md) | Module 19 | render-mode choice, transfer state, browser-only boundaries, hydration-safe UI | `ssr-exercise-starter` | `ssr-exercise-solution` |

## Notes On Coverage

- The current exercise surface is strongest for Phase 1, Phase 2, and the opening Phase 4 quality and SSR modules.
- Phase 3 practice currently flows through the module content plus the shared [debugging and profiling lab](../course/labs/03-debugging-and-profiling/README.md) while the next checkpoint app is still in planning.
- Checkpoint app work lives in [../apps/README.md](../apps/README.md) when you need a larger integration surface than an isolated exercise pair.