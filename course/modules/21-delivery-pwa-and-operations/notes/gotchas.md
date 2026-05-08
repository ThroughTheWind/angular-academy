# Gotchas

- Service worker support adds cache and update complexity even when the scaffold is easy to generate.
- Public and authenticated routes rarely deserve the same caching strategy.
- Browser configuration is visible to users and cannot be treated as secret storage.
- A successful build does not prove release readiness for the important route paths.
- Delivery guidance should stay attached to Angular feature behavior, not dissolve into generic ops prose.