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

Review a planned platform route and describe which parts should be prerendered, which should stay dynamic on the server, which logic must wait for the browser, and where hydration could fail if the boundaries stay unclear.

## Shared Surface

Use [apps/phase-4-platform/README.md](../../../apps/phase-4-platform/README.md) as the future runnable destination for this module. Its catalog, detail, and account surfaces are intended to make server rendering, hydration, metadata, and browser-only behavior visible in one app slice.

## Completion Checklist

See `notes/completion-checklist.md` before moving into authentication and application security.

## Exit Criteria

The learner can explain SSR tradeoffs with concrete route behavior, can keep browser-only logic behind explicit boundaries, and can reason about hydration failures as real engineering defects instead of generic framework weirdness.