# HttpClient And Request Flow

## Context

The first time learners fetch remote data, they often treat the network request as the whole feature and forget to design what the UI should do before, during, and after that request.

## Objective

Teach the basic Angular HTTP request flow and the responsibilities that appear as soon as data becomes asynchronous.

## Core Idea

`HttpClient` gives Angular applications a standard way to talk to remote endpoints, but the request itself is only one part of the design. The feature also needs a clear plan for loading, success, and failure. If those states are not designed up front, components become a mix of transport details and UI concerns.

## Example

A dashboard that loads tasks from `/api/tasks` should not only fetch the list. It should also decide:

- what the UI shows while waiting
- what happens if the request fails
- whether the raw response shape is suitable for direct rendering

Those decisions belong to the feature design, not just the network call.

## Mistakes To Avoid

- Calling HTTP directly in several components instead of giving the feature one data-access owner.
- Treating loading and error behavior as afterthoughts.
- Assuming the server response is already the best shape for the UI.

## Review Prompt

If a component starts a request, what additional states must the feature design account for before the UI is considered complete?