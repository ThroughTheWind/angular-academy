# Curriculum

This curriculum is designed to move a learner from web-platform readiness to senior-level Angular system design and delivery.

## Phase 0: Prerequisites

- HTML semantics and accessibility basics
- CSS layout, responsive design, and component styling fundamentals
- TypeScript essentials, generics, async programming, and tooling
- Node.js, package management, and developer workflow basics

## Phase 1: Angular Foundations

- Angular CLI and workspace structure
- standalone components, application bootstrap, and signals-aware APIs when they simplify the model
- templates, interpolation, property binding, event binding, and two-way binding
- built-in control flow and rendering lists effectively with identity tracking
- inputs, outputs, content projection, and component composition
- template references, queries, and dynamic rendering basics
- component styling, encapsulation, and UI organization

### Modules

- `00-prerequisites`
- `01-angular-foundations`
- `02-components-and-templates`
- `03-bindings-and-control-flow`
- `04-styling-and-ui-structure`

## Phase 2: Core Application Building

- directives, pipes, and template reuse decisions
- dependency injection, provider scope, and service design
- HTTP communication, API boundaries, caching, and error handling
- forms: template-driven, reactive, validation, dynamic forms, and custom form controls
- routing, nested routing, guards, resolvers, lazy loading, and navigation design

### Modules

- `05-directives-and-pipes`
- `06-dependency-injection-and-services`
- `07-http-and-data-access`
- `08-forms`
- `09-routing`

## Phase 3: Reactivity, Rendering, and Performance

- lifecycle hooks, teardown, and component lifecycle reasoning
- change detection internals, zone interaction, and rendering cost
- RxJS fundamentals, async composition, cancellation, and subscription lifecycle
- advanced RxJS operators and error handling
- signals, computed values, effects, input signals, and interop with RxJS
- performance profiling, bundle analysis, and optimization techniques

### Modules

- `10-lifecycle-and-debugging`
- `11-change-detection`
- `12-rxjs-foundations`
- `13-rxjs-advanced`
- `14-signals-and-rxjs-interop`
- `15-performance`

## Phase 4: Platform and Delivery

- testing foundations across units, components, router, HTTP, async flows, signals, and harnesses
- end-to-end automation, accessibility assertions, and release-confidence workflows
- accessibility and user-experience quality
- SSR, prerendering, hydration, SEO, transfer state, and server-client data boundaries
- authentication and authorization patterns
- deployment, service workers, environment strategy, and operational readiness
- Angular i18n and localization workflows

### Modules

- `16-angular-testing-foundations`
- `17-end-to-end-and-quality-automation`
- `18-accessibility-and-ux-quality`
- `19-ssr-prerender-and-hydration`
- `20-auth-and-application-security`
- `21-delivery-pwa-and-operations`
- `22-i18n-and-localization`

## Phase 5: Senior and Master-Level Practice

- state management tradeoffs and architecture choices
- reusable libraries, Angular CDK primitives, and internal platform thinking
- migrations, version strategy, and technical debt management
- observability, performance budgets, and production diagnostics
- enterprise architecture reviews and capstone delivery

### Modules

- `23-state-management-tradeoffs`
- `24-library-design-and-cdk`
- `25-migrations-and-upgrades`
- `26-observability-and-budgeting`
- `27-enterprise-capstone`

## Required Angular Mastery Topics

The repository must cover these as first-class learning outcomes, not side notes:

- components and template composition
- templates, content projection, queries, and dynamic rendering
- styling and view encapsulation
- dependency injection
- directives and pipes
- bindings
- inputs, outputs, and custom events
- forms and custom form controls
- HTTP and API boundaries
- routing and lazy loading
- change detection and zone interaction
- RxJS
- signals and RxJS interop
- testing foundations
- end-to-end automation
- accessibility
- SSR, prerendering, and hydration
- i18n and localization
- Angular CDK and harnesses
- service workers and delivery concerns
- performance and observability
- architecture and delivery