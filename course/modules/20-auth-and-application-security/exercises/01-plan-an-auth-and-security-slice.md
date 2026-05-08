# Exercise: Plan An Auth And Security Slice

## Scenario

The future Phase 4 platform app has a public `/catalog` route and a protected `/account` route. You need to define the first teachable auth slice for that app. The goal is not to build a full identity product. The goal is to make Angular responsibilities visible: protected navigation, session-aware UI, cross-cutting HTTP auth plumbing, and clear server-versus-browser security ownership.

## Target Outcome

Produce a short implementation plan for the first auth slice that a contributor could later scaffold into the platform app without inventing the security model from scratch.

## Constraints

- Keep the server as the final authority for authentication and authorization.
- Make protected-route behavior visible at the router boundary.
- Keep browser-only persistence or preferences separate from actual session credentials.
- Scope the slice tightly enough that it still teaches one clear auth boundary instead of every identity concern at once.

## Deliverable

Write a plan that covers:

- where current auth state lives and how components consume it
- how anonymous, checking, authenticated, and expired-session route states behave
- what the interceptor owns and what it must leave to features or the router
- one permission-sensitive UI action and how the server still enforces it
- one browser-only behavior that must stay outside shared rendering paths

## Acceptance Criteria

- The plan names a single auth state owner instead of scattering session logic across components.
- The plan explains how protected routing redirects or blocks access.
- The plan assigns credential and session-expiry plumbing to an interceptor without turning it into a general feature controller.
- The plan distinguishes UI-level authorization hints from server-enforced permissions.
- The plan identifies at least one SSR-sensitive or browser-only boundary explicitly.

## Common Pitfall

Do not treat a hidden action or a client-side role check as real security. If your plan would fail when a user bypasses the UI and calls the API directly, the server boundary is still missing.

## Manual Verification

If this plan were implemented, you should be able to manually verify:

- anonymous navigation to `/account` produces a clear redirect or blocked state
- an expired session produces a recoverable user flow instead of a silent failure
- the permission-sensitive action is both explained in the UI and rejected by the server when unauthorized
- browser-only preferences do not break server rendering or hydration assumptions