# Choose The Right Browser Journeys

## Context

Once a feature already has lower-layer confidence, the next question is whether any user journeys still need browser-level proof. End-to-end coverage becomes valuable when routing, page integration, and real interaction flow are the real behaviors under review.

## Objective

Teach learners to choose Playwright-level journeys based on unique browser confidence rather than on fear that lower-layer tests might miss something.

## Core Idea

End-to-end automation should answer questions that smaller tests cannot answer as clearly. Routed navigation, page-level state flow, guard redirects, persisted browser interactions, or smoke confidence across a deployment surface are good candidates. Pure form validation logic, data mapping, or small component reactions usually are not.

The important rule is uniqueness of confidence. If the browser adds no new information, the test likely belongs lower in the stack. If the journey depends on routing, page composition, and real user interaction order, Playwright becomes a stronger fit.

## Example

In the Phase 2 CRUD app, a good browser journey might prove that a learner can navigate from the request list to a detail view, attempt to edit without access, and observe the guarded redirect behavior. That proves routing and page-level integration. A poor browser journey would reassert every isolated form-validation rule already covered elsewhere.

## Mistakes To Avoid

- Choosing browser coverage for every visible feature because it feels closer to reality.
- Repeating lower-layer assertions through slow page navigation.
- Mistaking a long test for a high-value journey.

## Review Prompt

What user journey would still worry you if the feature already had good unit and Angular-aware tests, and why does that journey need browser-level proof?