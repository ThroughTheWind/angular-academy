# Gotchas

- A service is not automatically better than component logic; it needs a clear responsibility.
- Provider scope is a design decision because it changes who shares the instance and for how long.
- Avoid mixing DOM work or purely presentational concerns into services.
- If a helper has no state and no need for injection, it may not need to be a service at all.