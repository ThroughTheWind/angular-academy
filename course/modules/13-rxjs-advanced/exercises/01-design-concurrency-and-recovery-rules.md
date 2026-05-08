# Exercise: Design Concurrency And Recovery Rules

## Target Outcome

You are reviewing an Angular dashboard where live refresh, manual refresh, filter changes, and detail loading overlap in confusing ways. Your goal is to describe how you would assign concurrency rules, recovery boundaries, and retry decisions so the workflow stays correct and readable.

## Constraints

- Choose operators only after naming the business rule for each async branch.
- Keep unrelated workflows separate if they recover differently.
- Do not hide failures behind silent fallbacks that erase useful feedback.
- Keep the final design readable enough that a new reviewer can explain it back.

## Acceptance Criteria

- You identify at least two distinct workflow branches and explain why they should stay separate or combine.
- You justify one flattening strategy choice using user intent or data integrity rather than operator habit.
- You place error handling and retry at a boundary that matches the feature's recovery options.
- You explain one overlap case that should be ignored, queued, canceled, or allowed in parallel.
- You identify one advanced-looking refactor that should be rejected because it makes ownership less clear.

## Debugging Angle

One likely mistake is catching every error at the outermost stream and returning fallback data, which makes the page appear stable while masking branch-specific failure. Explain how you would disprove that approach before adopting it.

## Verification

Write a short workflow note with five parts: branches, concurrency rules, error boundaries, recovery plan, and retest. A reviewer should be able to follow the design without seeing the implementation.