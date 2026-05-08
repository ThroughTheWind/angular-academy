# Error Handling, Retry, And Stream Boundaries

## Context

Once a feature owns multiple async flows, failures stop being one-off events. The question becomes where the error should be caught, what work should retry, what state should survive, and how the feature stays understandable after a failure.

## Objective

Teach learners to place error handling and retry logic at the right boundary so streams remain recoverable without hiding meaningful failures.

## Core Idea

Errors should be handled where the feature can make a real decision about recovery. Catching too low can hide important failures and turn every result into ambiguous fallback data. Catching too high can collapse an entire feature stream when only one branch failed. Retry also needs a rule. Some failures are transient and justify another attempt. Some should fail fast so the user can see what happened and change course.

In Angular, this usually means keeping transport-specific retry logic near the data-access boundary when it is truly generic, while keeping user-facing fallback, status messages, and partial recovery behavior near the feature stream that owns the workflow. The goal is not to eliminate failure. It is to keep failure behavior readable and intentional.

## Example

A dashboard polls summary metrics, allows manual refresh, and loads a detail drawer on demand. If the detail request fails, the whole polling stream should not die. If the polling endpoint flakes once, a small retry may be acceptable, but an endless silent retry loop would hide the failure from both the learner and the user. Separate stream boundaries make those outcomes explicit.

## Mistakes To Avoid

- Adding `catchError` everywhere until no error is visible.
- Retrying requests without asking whether the action is safe or useful to repeat.
- Letting one failed branch kill an unrelated stream because all async work was collapsed too early.

## Review Prompt

What clues tell you an error belongs to one branch of a feature workflow instead of to the whole screen state?