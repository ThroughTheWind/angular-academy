# Data-Access Boundaries And Mapping

## Context

Even when a team already uses services, they often let API-specific field names and transport details leak into the rest of the application until every component knows too much about the backend.

## Objective

Teach why a data-access boundary should isolate HTTP details and why API response models often need to be mapped into clearer UI-facing models.

## Core Idea

The backend contract is not automatically the same as the frontend model. A data-access service should translate remote data into shapes the rest of the feature can understand. That keeps the application resilient when the API changes and prevents template code from depending on transport-specific naming or nested response structure.

## Example

An API might return:

- `due_at`
- `is_archived`
- nested owner data under `assignee.profile`

The UI may be easier to render if the application maps that into:

- `dueDate`
- `archived`
- `assigneeName`

The mapping is not cosmetic. It is part of defining a clean boundary between the backend contract and the feature model.

## Mistakes To Avoid

- Letting API field names spread through templates and child components.
- Doing response mapping separately in multiple UI surfaces.
- Hiding feature rules inside transport mapping instead of keeping them explicit.

## Review Prompt

Why is response mapping a design boundary rather than a minor formatting step?