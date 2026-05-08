# Solution: Phase 3 Debugging And Profiling Lab

## Recommended Approach

Treat the route as two interacting problems instead of one vague slowdown. First isolate whether duplicate refresh activity comes from repeated setup or missing teardown. Then isolate whether slow typing comes from broad checks, expensive template work, unstable list identity, or a child subtree that should communicate stricter rendering expectations.

## Why This Structure Works

The dashboard symptoms overlap. Duplicate refreshes can make stale text more visible, and broad rerenders can make a route feel broken even when the underlying data flow is correct. Splitting the investigation into lifecycle ownership and render-cost ownership prevents the common mistake of fixing the most visible symptom instead of the controlling boundary.

This also keeps the repair set smaller. The lifecycle side may only need correct teardown or moving side-effect setup to a better-owned boundary. The render side may only need stable list tracking, moving derived work out of a hot template path, or narrowing a component boundary with OnPush. Those are defensible fixes because each one matches a measured cause.

## Expected Findings

- The duplicate refresh activity likely comes from setup that repeats when the route or drawer is recreated without reliable teardown.
- The stale status text likely comes from state that survives longer than intended or from a late refresh path racing with recreated UI state.
- The slow filter interaction likely comes from repeated template work, broad parent checks, or unstable item identity causing list rows and summary cards to do more work than the interaction requires.

## Alternative Valid Choices

Depending on the evidence, a valid repair could use explicit teardown, `DestroyRef` with `takeUntilDestroyed`, moving derived view models into the component class, stable tracking with `@for (...; track item.id)`, or introducing OnPush at a boundary that now has clear input ownership. The important rule is to choose the smallest combination that addresses the proven causes.

## Angular-Specific Judgment

Angular makes this lab valuable because the symptoms cross framework-specific boundaries: lifecycle timing, route recreation, input identity, template evaluation, and component tree checks. Strong answers show that the learner can separate those concerns, prove which one is active, and avoid the instinct to paper over the problem with a broad architecture rewrite.