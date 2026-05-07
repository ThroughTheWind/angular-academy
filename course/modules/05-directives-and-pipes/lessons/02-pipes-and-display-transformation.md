# Pipes And Display Transformation

## Context

Once learners can bind values, the next failure mode is stuffing formatting logic into component methods or templates until basic display concerns become hard to scan.

## Objective

Teach when a pipe is the right tool for display-only transformation and when a value should instead be normalized earlier in the data flow.

## Core Idea

Pipes are for representation. They help a template say how a value should be shown without turning the component into a formatting utility. If the transformation is only for display, a pipe keeps the template expressive. If the transformation changes business meaning or shared application state, it belongs outside the pipe.

## Example

A `taskPriorityLabel` pipe can convert `"urgent"` to `"Urgent"` or `"high"` to `"High priority"` for the screen. That is display logic. Deciding that some tasks should be recategorized from `"high"` to `"urgent"` because of API rules is not display logic and should not live in a pipe.

## Mistakes To Avoid

- Using pipes to hide business rules that the component or service should own.
- Repeating string formatting in templates when a small pipe would make intent clearer.
- Assuming a pipe is always the answer when the real problem is messy input data upstream.

## Review Prompt

How would you decide whether a transformation belongs in a pipe, in the component, or before the data reaches the UI?