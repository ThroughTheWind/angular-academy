# Solution: Plan A Playwright Slice

## Recommended Approach

Start with the release risks that only the browser layer can prove clearly, then keep the suite small enough that each journey has a unique purpose. The first Playwright slice should complement lower-layer confidence, not replace it.

## Why This Structure Works

End-to-end automation is expensive confidence. It becomes worthwhile when it proves routed navigation, page-level composition, and high-value release paths that smaller tests cannot express as well. A structured planning pass protects that value by keeping the suite focused on unique browser questions.

That also keeps maintenance cost lower. When the browser suite stays narrow and outcome-focused, contributors can change component internals or smaller logic boundaries without breaking tests that were never supposed to care about those details.

## Alternative Valid Choices

Depending on the feature, a valid Playwright slice could focus more on access control, more on submission flow, or more on routed smoke coverage. The important choice is ensuring that each browser journey protects a different release risk instead of merely adding more clicks.

## Angular-Specific Judgment

Angular features already have strong lower-layer tools for logic, component, router, and HTTP collaboration. Playwright becomes valuable when it proves the routed browser experience that those tools intentionally stop short of proving.

The runnable follow-up for this plan now lives at [exercises/07-end-to-end/README.md](../../../../exercises/07-end-to-end/README.md).