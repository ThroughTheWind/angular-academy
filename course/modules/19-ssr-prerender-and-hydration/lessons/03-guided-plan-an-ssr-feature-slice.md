# Guided Plan: An SSR Feature Slice

## Context

The first SSR teaching slice should not try to convert the whole application. It should choose one or two routes that make rendering mode, metadata, and hydration boundaries visible enough to teach and debug.

## Objective

Walk through how to define a small SSR feature slice with clear route purpose, data boundaries, and browser-only escape hatches.

## Core Idea

Start by naming the route's public role, data source, and browser-only needs. Then decide whether the route should be prerendered, server-rendered on demand, or left client-only. After that, identify the features that can safely render on the server, the state that should transfer across the boundary, and the UI that should wait for the browser.

This order matters because SSR work becomes harder when the route boundary stays vague. A good plan makes it obvious why the route exists, what users gain from server output, and which assumptions would break hydration if left unguarded.

## Example

Imagine planning the platform app's catalog detail route. A focused slice might server-render the main content and metadata, transfer the initial fetched data so the browser does not immediately refetch it, and defer a browser-only preference panel until after hydration. That is more teachable than trying to SSR every route in the app at once.

## Mistakes To Avoid

- Starting with infrastructure before deciding which route behavior is actually worth server rendering.
- Hiding browser-only logic inside shared components and hoping hydration will tolerate it.
- Choosing too many routes at once for the first SSR slice.

## Review Prompt

If you could SSR only one route first, what would make that route a better teaching surface than the rest of the app?