# Exercise: Plan A Playwright Slice

## Target Outcome

You are reviewing a routed Angular app and deciding what the first Playwright suite should cover. Your goal is to describe which browser journeys create unique release confidence, which lower-layer tests should already exist, and which tempting browser tests should be rejected.

## Constraints

- Start from release risk, not from page count.
- Keep browser journeys limited to behaviors the browser layer uniquely proves.
- Do not rebuild every unit or component assertion through the browser.
- Include at least one quality or release-confidence assertion beyond simple page navigation.

## Acceptance Criteria

- You identify two or three browser journeys with clearly different confidence goals.
- You explain what lower-layer coverage should already protect the same feature.
- You justify one quality or release-confidence assertion that belongs in the browser layer.
- You reject at least one broad browser test because it would duplicate confidence or create flake.
- You define one retest signal that would tell a reviewer the Playwright slice is worth keeping.

## Debugging Angle

One likely mistake is broadening the browser suite after every bug until it becomes the default confidence layer for the whole app. Explain how you would disprove that instinct before accepting a new end-to-end test.

## Verification

Write a short browser-testing note with five parts: release risk, chosen journeys, lower-layer coverage, rejected overlap, and retest. A reviewer should be able to follow the reasoning without seeing the implementation.

When you are ready to move from planning to code, apply that note to [exercises/07-end-to-end/README.md](../../../../exercises/07-end-to-end/README.md).