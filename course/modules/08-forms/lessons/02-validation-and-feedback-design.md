# Validation And Feedback Design

## Context

Many form implementations technically validate input but still leave users confused because the timing, message design, and recovery path are unclear.

## Objective

Teach how to design validation and feedback so the form communicates what is wrong, when it matters, and what the user should do next.

## Core Idea

Validation is not only a code rule; it is part of the user experience. A good form distinguishes between local input validity, cross-field consistency, and submission failures from the server. Those states should not all be represented the same way because they describe different problems.

## Example

An email field may need immediate format feedback, while a duplicate-email error may only appear after submission because it depends on the server. A start date and end date may be individually valid but collectively wrong, which means the form needs a cross-field validation rule rather than two separate error messages.

## Mistakes To Avoid

- Showing every error immediately before the user has meaningfully interacted with the form.
- Mixing server-submission failures with local validation errors as if they were the same thing.
- Hiding complex validation rules so deeply that reviewers cannot tell why the form is invalid.

## Review Prompt

How would you separate local field validation, cross-field validation, and server submission errors in a way that helps both the user and the developer?