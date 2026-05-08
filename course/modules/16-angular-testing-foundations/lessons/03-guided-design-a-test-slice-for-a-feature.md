# Guided Design: A Test Slice For A Feature

## Context

The first testing pass on a real feature should not try to prove the whole application. It should choose a few high-value boundaries and make their behavior legible.

## Objective

Walk through how to define a small, layered testing slice for a routed Angular feature without spreading one behavior across too many tests.

## Core Idea

Start from one concrete user or feature behavior. Then decide which boundary owns the key decision, which dependencies need Angular-aware setup, and which assertions would only duplicate confidence. A good testing slice often combines a few narrow tests at different layers, but each one exists for a distinct reason.

This matters because testing can become another form of architecture drift. If every collaborator is mocked and every boundary is asserted everywhere, the tests become slower, harder to trust, and harder to update than the feature itself. The goal is confidence with ownership, not maximum spec count.

## Example

Imagine designing the first tests for the Phase 2 CRUD request editor. One slice might isolate request mapping rules, one might prove the component renders resolver-backed data and validation state correctly, and one might prove the router and guard collaboration for edit access. That is stronger than one huge integration spec or ten nearly identical shallow tests.

## Mistakes To Avoid

- Starting with the broadest possible integration test because the feature feels important.
- Mocking every collaborator until the test no longer resembles Angular behavior.
- Treating signals or async helpers as special cases that must be tested in isolation from the feature they support.

## Review Prompt

If you could keep only three tests for a routed feature, how would you choose them so each one protects a different boundary?