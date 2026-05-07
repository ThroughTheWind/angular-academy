# Guided Refactor: HTTP Out Of The Component

## Context

An early HTTP implementation often starts in the component because it feels fastest. The problem appears later, when loading flags, error handling, mapping, and retry behavior all accumulate in the same UI file.

## Objective

Walk through a refactor that moves transport details into a data-access service while keeping the component responsible for UI state and presentation decisions.

## Core Idea

The component should coordinate the screen, not own the backend contract. A data-access service should know how to talk to the API and how to translate that response into a feature model. The component should decide how to represent loading, empty, error, and success states for the user.

## Example

Imagine a tasks page that currently:

- calls `HttpClient` directly
- stores `isLoading` locally
- parses the response shape inline
- builds an error message inside the same subscription logic

One better split is:

- move request and response mapping into a tasks data-access service
- let the component coordinate which UI state to show
- keep presentation-specific empty-state wording in the component or template

The feature becomes easier to test and review because API concerns and screen concerns no longer compete for the same file.

## Mistakes To Avoid

- Moving UI-specific loading text or screen composition into the data-access service.
- Leaving half the response mapping in the component after the refactor.
- Trying to solve advanced retry or stream composition concerns before the basics are clear.

## Review Prompt

After moving HTTP into a data-access service, what responsibilities should still stay in the component so the screen remains understandable?