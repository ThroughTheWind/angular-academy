# Phase 2 CRUD Checkpoint

This is the Phase 2 Angular 21 checkpoint application for the first real application-building slice of the course.

## Teaching Goals

- combine services and dependency injection with a clear feature-owned state boundary
- load initial data through `HttpClient` without smearing transport concerns across routed pages
- use a reactive form that changes validation rules as the request workflow changes
- organize CRUD screens under a route structure that uses a guard and a resolver intentionally

## Included Features

- overview screen that summarizes the request workspace
- request list and detail routes
- create and edit routes for release requests
- in-memory create, update, and delete actions after the initial HTTP bootstrap load
- coordinator-access toggle that makes the edit guard behavior visible

## Commands

- Start: `pnpm start`
- Build: `pnpm build`

## Scope Notes

This checkpoint intentionally keeps writes local after the initial HTTP load. That keeps the teaching focus on Phase 2 decisions: service boundaries, data bootstrapping, form ownership, and route design.

## Follow-up Tasks

- add a real write API when the later HTTP and RxJS phases need async mutation flows
- add tests once the repository introduces a consistent testing slice for runnable apps
- decide whether later phases should persist the coordinator-access flag in route or app state
