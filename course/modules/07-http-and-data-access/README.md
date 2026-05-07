# 07 HTTP And Data Access

This module introduces external data without letting transport concerns take over the application structure. The learner should understand that fetching data is only part of the problem; the harder engineering decision is where API details end and feature state begins.

## Focus

- `HttpClient` as the Angular HTTP entry point
- data-access services as API boundaries
- mapping response models into UI-friendly models
- loading and error ownership
- keeping transport details out of presentation logic

## Lessons

- `01-http-client-and-request-flow.md`
- `02-data-access-boundaries-and-mapping.md`
- `03-guided-refactor-http-out-of-the-component.md`

## Exercise

Review a feature that fetches remote data directly in the component and propose a data-access boundary that handles mapping, loading, and error behavior more clearly.

## Completion Checklist

See `notes/completion-checklist.md` before moving into forms.

## Exit Criteria

The learner can explain where HTTP logic should live, can separate API shape from UI shape, and can design a simple data-access flow that keeps asynchronous state understandable instead of smearing it across the component tree.