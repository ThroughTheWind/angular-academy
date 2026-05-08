# Solution: Plan An Auth And Security Slice

## Recommended Structure

Start with one shared auth state surface, one protected route, one interceptor, and one permission-sensitive action.

- Expose current auth state through a dedicated service or facade that returns status plus current-user data to the router and account shell.
- Protect `/account` with a guard that handles anonymous and expired-session states explicitly.
- Use an interceptor for credential attachment and consistent 401 or 403 handling.
- Include one permission-sensitive action inside the account route, such as editing notification or billing preferences.
- Keep one browser-only preference, such as the last-opened account tab, behind an explicit browser boundary and separate from credentials.

## Why This Shape Works

This plan keeps Angular responsible for navigation flow, view state, and repeated HTTP wiring without overstating what the client can secure. It is small enough to teach clearly, but it still exposes real decisions:

- where auth state belongs
- how guards and interceptors differ
- how UI-level authorization differs from server enforcement
- how SSR-sensitive browser APIs should be isolated

Using a server-controlled session model such as an HTTP-only cookie is a clean teaching choice for the first platform slice because it avoids encouraging learners to store sensitive credentials directly in browser-managed application state. If a bearer-token example is ever introduced later, it should be framed as a tradeoff with explicit storage and refresh risks rather than as the default answer.

## Angular-Specific Decisions

- Guards shape route behavior but do not replace API authorization.
- Interceptors handle cross-cutting request concerns but should not own every auth branch in the app.
- Components react to auth and permission state; they do not become the source of truth for session validity.
- Browser-only state must remain behind an explicit boundary so shared rendering paths stay safe for SSR and hydration.

## Alternative Valid Choices

An observable-based auth facade or a signal-based one can both work if the ownership stays clear. A `canMatch` guard may be appropriate for some protected lazy routes, while `canActivate` may be enough for a small eager route tree. The important part is explaining the tradeoff and keeping the server as the final security authority.

## Review Checklist

- Can a contributor explain the difference between auth state, route flow, and server authorization?
- Does the plan keep the first secure slice small enough to teach in one module?
- Are browser-only APIs isolated from shared rendering paths?
- Would the app still be secure if a user ignored the UI and called the API directly?