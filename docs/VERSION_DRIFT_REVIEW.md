# Version Drift Review

Use this document when reviewing curriculum changes against Angular version drift.

## Default Rule

Angular Academy targets Angular 21 unless a file explicitly teaches migration, compatibility, or legacy patterns.

## Review Triggers

Run a version-drift review when:

- Angular releases a new major or a meaningful minor with teaching impact
- the Angular CLI changes defaults that affect new workspaces
- a teaching example relies on APIs, syntax, or defaults that may have changed
- contributor changes introduce patterns that look older than the repository baseline

## What To Review

Check these surfaces in order:

1. Angular version and compatibility docs
2. repository baseline files such as `.node-version`, `package.json`, and workspace package versions
3. `.github/` instructions that describe Angular defaults
4. runnable exercises and checkpoint apps
5. curriculum and lesson wording that references framework behavior or defaults

## Review Questions

- Does the change still teach the current Angular default path?
- Did Angular CLI defaults change in a way that affects scaffolding or file naming?
- Are signals, built-in control flow, standalone APIs, SSR guidance, and testing defaults still described accurately?
- Does any example now look like a legacy pattern without being labeled as such?
- Should the repository baseline move forward, or should a lesson explicitly document the version contrast instead?

## Acceptable Outcomes

- keep the current baseline and adjust wording
- update the repository baseline and runnable projects
- preserve an older example only when it is labeled as legacy or migration-focused

## Unacceptable Outcome

Do not merge changes that silently reintroduce outdated Angular guidance into normal learning-path content.