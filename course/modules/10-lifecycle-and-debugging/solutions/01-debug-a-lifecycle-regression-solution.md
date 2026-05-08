# Solution: Debug A Lifecycle Regression

## Recommended Approach

Trace the feature from user action to component creation, side-effect setup, render, and teardown. The best first fix is usually the one that restores correct ownership of the side effect instead of hiding the symptom with extra flags.

## Why This Structure Works

Lifecycle regressions often appear as duplicate requests, stale banners, or inconsistent UI state, but those symptoms do not tell you where the bug lives. A structured debugging flow narrows the problem to one ownership boundary: setup happened too often, teardown never happened, or DOM-dependent logic ran before the view was ready.

Once that boundary is clear, the repair stays smaller. You can move work to the correct hook or teardown mechanism instead of broadening the service API, changing route flow, or adding defensive conditionals that only hide the broken timing.

## Alternative Valid Choices

Depending on the bug, a valid fix could use explicit `ngOnDestroy`, `DestroyRef` with `takeUntilDestroyed`, or moving DOM-dependent logic to a later render boundary. The important decision is matching the fix to the actual lifecycle failure rather than to the most visible symptom.

## Angular-Specific Judgment

Angular gives you hooks, router lifecycles, and RxJS interop helpers, but those tools only help if you assign ownership clearly. Debugging should tell you whether the problem belongs to render timing, subscription lifetime, event wiring, or state flow before you decide which Angular abstraction to use.