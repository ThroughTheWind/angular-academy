# 03 HTTP Exercise Set

This runnable exercise set teaches the difference between screen-state ownership and transport ownership.

## Goal

Take a support-queue feature that currently calls `HttpClient` directly in the root component and refactor it so transport details and API-field mapping live behind a data-access boundary.

The starter intentionally keeps the HTTP request, inline API-to-UI mapping, and retry/error handling setup in one component. The learner's job is to move transport and mapping responsibilities into a dedicated service while keeping loading, empty, and error presentation decisions in the screen.

## Structure

- `starter/` contains the learner-facing Angular 21 project
- `solution/` contains a reviewed Angular 21 solution with a dedicated data-access service

## Focus

- `HttpClient` usage
- data-access boundaries
- API-to-UI mapping
- loading and error ownership
- keeping the presentational component tree aligned across starter and solution

## Run The Exercise

- Starter: `pnpm --filter http-exercise-starter start`
- Solution: `pnpm --filter http-exercise-solution start`
- Starter build check: `pnpm --filter http-exercise-starter build`
- Solution build check: `pnpm --filter http-exercise-solution build`

## Acceptance Criteria

- the UI stays runnable before and after the refactor
- a data-access service owns the HTTP request and API-to-UI mapping
- the component still owns loading, empty, and error presentation
- raw API field names do not leak into the presentational component contracts
- the starter and solution stay easy to compare

## Validation Notes

This repository's root validator does not include this exercise pair yet. Use the package build commands above to validate it until phase 2 runnable-workspace validation is expanded.