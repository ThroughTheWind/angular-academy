# Exercise: Plan The Data-Access Boundary

## Target Outcome

You are reviewing a feature whose component calls `HttpClient` directly, maps API fields inline, and manages loading and error flags in the same block of code. Your goal is to propose a refactor that gives the feature a clearer data-access boundary.

## Constraints

- Keep transport details out of templates.
- Keep API-to-UI mapping in one owner.
- Keep presentation-specific loading and error wording close to the screen.
- Do not introduce advanced RxJS patterns that the course has not taught yet.

## Acceptance Criteria

- You identify what should move into a data-access service.
- You identify what should remain in the component.
- You explain why the UI model should differ from the raw API model, if appropriate.
- You describe how loading, success, empty, and error states should be represented.

## Debugging Angle

One likely bug is accidentally spreading API field names across the UI before a clean mapping boundary exists. Another is hiding screen-specific state entirely in the data-access service. Explain which bug would be harder to notice in code review and why.

## Verification

Write a short before-and-after responsibility split for the component and the data-access service. A reviewer should be able to tell exactly where HTTP, mapping, and UI state ownership live.