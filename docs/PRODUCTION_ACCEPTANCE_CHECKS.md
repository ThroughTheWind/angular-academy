# Production Acceptance Checks

Use this checklist when a runnable example is meant to teach production-facing Angular concerns such as accessibility, SSR, hydration, performance, or localization.

The goal is to keep production quality review concrete and teachable. A sample app does not need enterprise completeness, but it does need clear acceptance checks for the concerns it claims to teach.

## When To Use It

Run this review when:

- a module or milestone claims to teach SSR, hydration, accessibility, delivery, or localization
- a planned app is intended to become the main production-facing example for a phase
- a contributor proposes a platform-facing feature that introduces browser-server boundaries, route-level metadata, or localized UI
- a sample app is close to being called done for a production-facing teaching slice

## Accessibility Checks

- verify semantic structure for the main page hierarchy, forms, navigation, and landmark regions
- verify focus movement across route changes, conditional panels, dialogs, or drawers
- verify keyboard access for the primary user path without relying on pointer-only affordances
- verify async feedback is understandable in context and helps the user recover from loading, error, and success states
- reject accessibility fixes that rely on extra ARIA where native structure and clearer ownership would solve the problem first

## SSR And Hydration Checks

- verify each route's rendering mode is justified: CSR, prerendering, or SSR
- verify browser-only logic is explicitly guarded and does not leak into shared rendering paths
- verify server-rendered output and initial hydrated UI do not silently diverge on the main user path
- verify transfer-state or equivalent bootstrap-caching behavior is explicit enough that contributors can explain it
- reject SSR expansion that does not improve the route's actual teaching goal or deployment behavior

## Performance Checks

- use [docs/PERFORMANCE_REVIEW_CHECKLIST.md](./PERFORMANCE_REVIEW_CHECKLIST.md) when the app claims rendering or bundle tradeoff coverage
- verify the measured bottleneck category before proposing optimizations
- verify render, reactive, and shipped-code issues are not collapsed into one vague performance label
- verify deferred rendering or lazy-loading decisions belong to clear route or feature boundaries
- reject optimizations that add complexity without changing the measured hot path

## Localization Checks

- verify text, labels, messages, and route-level content are not hard-coded in ways that block localization later
- verify metadata, headings, and primary navigation content have a clear ownership path for localized variants
- verify formatting concerns such as dates, numbers, or currencies are not implicitly tied to one locale when the feature claims broader support
- verify browser-only persisted preferences do not quietly override route or server expectations about locale
- reject localization support that exists only as placeholder prose without a clear application surface

## Review Outcome

Do not call a production-facing example ready until a reviewer can answer all of the following:

- Which production-facing concerns does this app intentionally teach?
- Which route or feature boundaries own those concerns?
- What evidence shows the app meets the relevant accessibility, SSR, performance, and localization expectations?
- Which concerns are intentionally deferred, and where is that deferral captured?
- Why is this review outcome strong enough for the phase without pretending the sample app is a full product?