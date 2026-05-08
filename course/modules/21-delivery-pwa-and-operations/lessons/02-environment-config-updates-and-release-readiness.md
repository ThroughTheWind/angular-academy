# Environment Config, Updates, And Release Readiness

## Context

Many delivery failures are configuration failures. Teams treat environment files as secret stores, ship apps that cannot explain their own update behavior, or call a release ready because one local build succeeded.

## Objective

Show how Angular configuration, update handling, and release readiness should stay explicit and teachable.

## Core Idea

Client configuration is not a secret vault. Environment files, build-time defines, and runtime public config should only contain values the browser is allowed to know, such as a public API base URL, feature flags meant for the client, or locale defaults. Secrets, signing keys, and true authorization logic stay on the server or deployment platform.

Update behavior also needs an owner. If service worker support exists, the app should define how a new version is discovered, when the user is prompted, and how a safe refresh happens. If service worker support does not exist yet, the release notes should still describe the expected deployment behavior instead of leaving it implicit.

Release readiness for a course app should stay concrete. A small smoke path is enough if it proves the important route boundaries still work: the public route renders, the protected route behaves correctly, auth state still flows, and any SSR-sensitive or localized surfaces remain intact after the build and deployment step.

## Example

The platform app can expose a public runtime config for API origin and supported locales while keeping credentials and signing behavior server-side. If a new deployment changes cached shell assets, the release slice should define whether the user sees an update prompt, an automatic reload, or a documented manual refresh path.

## Mistakes To Avoid

- Treating client-side environment files as a safe place for secrets.
- Shipping update behavior no contributor can explain.
- Calling a release ready without route-level smoke checks for public and protected paths.

## Review Prompt

Which Angular configuration values belong safely in the browser bundle, and which ones must stay outside it even if that makes local setup slightly harder?