# Exercise: Plan An SSR Boundary

## Target Outcome

You are reviewing a planned Angular platform app and deciding how one routed feature should render. Your goal is to describe which parts should be client-rendered, prerendered, or server-rendered, which logic must remain browser-only, and where hydration is most likely to fail if the boundaries stay unclear.

## Constraints

- Start from the route's real behavior and user needs.
- Separate rendering-mode choice from browser-only logic choice.
- Make transfer-state or cached bootstrap behavior explicit if you rely on it.
- Include at least one risk you would defer because the first SSR slice should stay small.

## Acceptance Criteria

- You justify one route-level rendering choice with concrete tradeoffs.
- You identify at least one browser-only concern that must stay behind an explicit boundary.
- You explain one place where hydration could fail and why.
- You describe where metadata, first-response content, or transferred state belongs.
- You reject at least one broader SSR expansion because it would hide the teaching goal.

## Debugging Angle

One likely mistake is assuming SSR success means hydration is already correct. Explain how you would disprove that assumption before declaring the feature stable.

## Verification

Write a short SSR-planning note with five parts: route goal, rendering choice, browser-only boundary, hydration risk, and retest. A reviewer should be able to follow the reasoning without seeing the implementation.

When you are ready to move from planning to code, apply that note to [exercises/09-ssr/README.md](../../../../exercises/09-ssr/README.md).