# 19 SSR, Prerender, And Hydration

This module treats server rendering as a practical boundary problem, not as an optional deployment feature. The learner should be able to explain when CSR, prerendering, or SSR fit the route, where browser-only logic must stop, and how to debug hydration-sensitive behavior when the server and browser disagree.

## Focus

- CSR versus prerendering versus SSR tradeoffs
- browser-only logic and server-safe feature design
- hydration-sensitive UI and mismatch diagnosis
- transfer state, metadata, and SEO ownership
- planning SSR surfaces that teach real deployment-facing Angular behavior

## Lessons

- `01-choose-csr-prerender-or-ssr-by-tradeoff.md`
- `02-browser-server-boundaries-and-hydration-failures.md`
- `03-guided-plan-an-ssr-feature-slice.md`

## Exercise

Complete [exercises/09-ssr/README.md](../../../exercises/09-ssr/README.md) by repairing a small SSR detail route. The target surface keeps the catalog index prerendered, the detail route server-rendered, and the browser-only saved note behind a hydration-safe boundary.

## Shared Surface

Use [exercises/09-ssr/README.md](../../../exercises/09-ssr/README.md) as the first runnable destination for this module, and [apps/phase-4-platform/README.md](../../../apps/phase-4-platform/README.md) as the broader checkpoint app surface it grows into. Together they make render mode, transfer state, hydration-sensitive browser state, and browser-only boundaries concrete before the later platform modules add more delivery and auth behavior.

## Completion Checklist

See `notes/completion-checklist.md` before moving into authentication and application security.

## Exit Criteria

The learner can explain SSR tradeoffs with concrete route behavior, can keep browser-only logic behind explicit boundaries, and can reason about hydration failures as real engineering defects instead of generic framework weirdness.