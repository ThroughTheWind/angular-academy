# Exercise: Write A Performance Review

## Target Outcome

You are reviewing an Angular dashboard route that feels heavy on first load and sluggish during repeated filtering. Your goal is to describe how you would separate those bottlenecks, profile them, and propose the smallest optimization plan that changes the measured result.

## Constraints

- Start from evidence, not from an optimization preference.
- Distinguish route-load cost from repeated-interaction cost.
- Match each optimization to the measured bottleneck category.
- Include at least one optimization you would reject and why.

## Acceptance Criteria

- You identify at least two distinct bottleneck categories on the same route.
- You describe what tool or evidence you would use to validate each bottleneck.
- You choose one render or reactive optimization and one bundle or deferral optimization only if the evidence supports both.
- You explain which feature boundary owns each proposed change.
- You reject one attractive optimization because it would add complexity without improving the measured hot path.

## Debugging Angle

One likely mistake is assuming every slow route needs both rendering fixes and bundle fixes. Explain how you would disprove that assumption before broadening the performance plan.

## Verification

Write a short review note with five parts: slow path, evidence, bottleneck category, change set, and retest. A reviewer should be able to follow the reasoning without seeing the implementation.