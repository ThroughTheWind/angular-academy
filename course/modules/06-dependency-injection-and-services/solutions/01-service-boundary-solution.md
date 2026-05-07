# Solution: Choose The Service Boundary

## Recommended Structure

Move feature state, derived task summaries, and persistence logic into a dedicated feature service. Keep view-only toggles, direct event handlers, and template composition in the component.

## Why This Structure Works

The service becomes the stable owner of logic that has meaning beyond one rendering pass. Filter state, derived counts, and storage persistence are feature responsibilities, not template responsibilities. Keeping them in the service avoids duplicating them across components and makes the feature easier to evolve.

The component still matters because it decides how the feature is rendered, when user actions should invoke the service, and how the returned state maps into UI pieces. That separation keeps the service from becoming a second component and keeps the component from becoming an ad hoc feature engine.

Provider scope should match the expected lifetime. If the feature state should reset when the feature is destroyed, provide the service at the feature boundary. If it must be shared across the broader application, justify that explicitly instead of defaulting to global scope.

## Alternative Valid Choices

If the feature is truly tiny and no other surface needs the logic, leaving more state in the component can be valid. If only pure utility functions are shared, a plain helper module may be better than an injectable service.

## Angular-Specific Judgment

Angular's dependency injection system is powerful because it lets you give responsibilities a deliberate lifetime and owner. The judgment is not in using DI everywhere, but in making the scope and boundary match the feature.