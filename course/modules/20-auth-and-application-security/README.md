# 20 Auth And Application Security

This module treats authentication and application security as boundary design problems, not as a login form plus a hidden button. The learner should be able to separate identity, route access, session plumbing, and permission checks so Angular contributes clear user-facing behavior without pretending the client alone makes the app secure.

## Focus

- authentication versus authorization responsibilities
- auth-aware routing, guards, and redirect flow
- interceptors, session expiry handling, and unauthorized UX
- storage strategy, cookies, tokens, and browser-only boundaries
- server enforcement versus client-side visibility rules

## Lessons

- `01-design-authentication-boundaries-before-ui-wiring.md`
- `02-choose-guards-interceptors-and-authorization-ui-deliberately.md`
- `03-guided-plan-a-secure-account-slice.md`

## Exercise

Plan the first secure account slice for the future platform app. Define where auth state lives, how protected routing behaves, which session work belongs in an interceptor, which permission checks remain server-owned, and how browser-only persistence stays out of shared rendering paths.

## Shared Surface

Use [apps/phase-4-platform/README.md](../../../apps/phase-4-platform/README.md) as the future runnable destination for this module. Its public catalog routes and auth-aware account route are intended to make login state, unauthorized navigation, SSR-safe boundaries, and security ownership visible in one app slice.

## Completion Checklist

See `notes/completion-checklist.md` before moving into delivery, PWA, and operations.

## Exit Criteria

The learner can explain where Angular should own auth behavior, can choose guards and interceptors without overloading them, can keep browser-only session assumptions behind explicit boundaries, and can describe why server authorization remains the final authority even when the UI reacts to auth state.