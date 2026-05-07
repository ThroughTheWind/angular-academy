# Solution: Plan The Data-Access Boundary

## Recommended Structure

Move the HTTP request and API-to-feature-model mapping into a dedicated data-access service. Keep screen-specific loading presentation, empty-state wording, and direct user interaction handling in the component.

## Why This Structure Works

The data-access service becomes the single owner of backend communication and response translation. That means the rest of the feature can work with a stable model instead of depending on raw transport details. When the API changes, the impact is concentrated at the boundary instead of leaking into multiple UI surfaces.

The component still owns how the screen behaves for the user. It decides whether to show a loading skeleton, an error panel, an empty state, or the final list. That is presentation logic, even though it depends on asynchronous data.

## Alternative Valid Choices

If a feature is extremely small, a thin component plus a thin data-access service can still be valid. The important decision is not the number of files, but whether transport details, mapping, and UI behavior have clear owners.

## Angular-Specific Judgment

Angular's `HttpClient` is easy to call directly, which is exactly why beginners need a boundary rule. Convenience at the call site is not the same as good feature structure.