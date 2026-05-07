# Route Structure And Navigation

## Context

Beginners often treat routes as a list of URLs instead of as the backbone of how users move through the application and how features are divided.

## Objective

Teach how route structure should reflect feature boundaries, navigation flow, and the mental model the application presents to the user.

## Core Idea

Routes are part of the application's information architecture. A good route tree tells the truth about how screens relate to each other. If the route structure is confusing, navigation, deep linking, and feature ownership all become harder to reason about.

## Example

A tasks feature may need routes for a list, detail view, and edit flow. If those screens are related, the route structure should make that relationship obvious instead of treating them as disconnected pages with arbitrary URLs.

## Mistakes To Avoid

- Designing routes around folder names instead of around the user journey.
- Putting unrelated screens under the same route branch because it feels convenient.
- Treating navigation links as the same problem as route structure.

## Review Prompt

How would you tell whether a route tree matches the feature model or merely mirrors implementation details?