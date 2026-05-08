# Gotchas

- Hiding an action in the UI does not enforce authorization.
- Shared auth code becomes fragile when it assumes browser-only APIs always exist.
- A guard can improve navigation flow without becoming the system's only security boundary.
- Interceptors should centralize repeated auth plumbing, not absorb every feature decision.
- The first auth slice should teach one clear secure route boundary, not a full identity platform.