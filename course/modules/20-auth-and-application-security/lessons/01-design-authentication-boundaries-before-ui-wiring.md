# Design Authentication Boundaries Before UI Wiring

## Context

Angular teams often start auth work by wiring a login screen and hiding a few buttons. That skips the harder question: which parts of auth belong to routing, session state, browser storage, and backend enforcement. In a platform-facing app, weak boundaries create redirect loops, SSR leaks, and security claims the client cannot actually keep.

## Objective

Teach learners to separate authentication, authorization, and session-management concerns before choosing components, guards, or storage.

## Core Idea

Authentication answers who the user is and whether a session exists. Authorization answers what that user is allowed to do. Application security includes how credentials flow, how session expiry is handled, and which trust decisions stay on the server.

Angular should own the user-facing boundary: loading state, signed-in versus signed-out rendering, protected route flow, and session-expired recovery. It should not pretend the browser is the final authority. A component should not parse tokens, read privileged claims directly from storage, or decide that a hidden button equals secure authorization.

The first design step is to define one auth state surface that components and routes can consume safely. That surface might be a service exposing a signal or observable with the current user, session status, and permission hints. Browser-only persistence, if any exists, should be guarded explicitly so shared rendering paths do not assume `localStorage`, `window`, or a client-only token cache is always available.

## Example

On the future platform app, `/catalog` stays public while `/account` requires a valid session. The auth boundary exposes `anonymous`, `checking`, `authenticated`, and `expired` states to the router and the account shell. The browser may remember a non-sensitive account tab preference, but the actual session credential stays in a server-controlled flow such as an HTTP-only cookie. The UI can adapt to the current state, but the API still decides whether the user may read billing data or update settings.

## Mistakes To Avoid

- Treating authentication and authorization as the same thing.
- Letting components read raw credentials or parse claims directly from browser storage.
- Assuming a client-side visibility rule is equivalent to server-enforced security.

## Review Prompt

If an Angular app has a public catalog route and a protected account route, which auth responsibilities belong in shared state, which belong in routing, and which must still be enforced by the server?