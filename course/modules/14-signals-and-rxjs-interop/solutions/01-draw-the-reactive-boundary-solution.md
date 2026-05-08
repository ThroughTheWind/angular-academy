# Solution: Draw The Reactive Boundary

## Recommended Approach

Start by dividing the feature into two questions: what state is local and derivable, and what workflows are still external and time-based. Then keep signals responsible for the first category and RxJS responsible for the second. Interop should appear only where those two categories meet.

## Why This Structure Works

Signals and RxJS solve different problems well. Signals simplify local and derived UI state because they make dependencies explicit and keep updates close to where the value is rendered. RxJS remains stronger for workflows that involve overlap, cancellation, retry, and async coordination over time. A feature that ignores that distinction usually ends up with more reactive machinery, not less complexity.

Once the categories are clear, interop becomes easier to justify. Converting a stable results stream into a signal for derived UI state is defensible. Converting everything back and forth on each layer is usually a sign that the boundary was never named.

## Alternative Valid Choices

Depending on the feature, a valid solution could keep more state local to the routed component, expose a small signal-backed facade from a service, or reserve signals mostly for display-level derivation while keeping richer workflow state in RxJS. The important rule is explaining why each layer owns the state it owns.

## Angular-Specific Judgment

Angular is strongest here when signals improve local rendering clarity and RxJS keeps external async rules explicit. Good interop makes that boundary visible. Poor interop only hides the same ownership problem behind newer APIs.