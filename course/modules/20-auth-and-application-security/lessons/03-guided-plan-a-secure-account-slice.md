# Guided: Plan A Secure Account Slice

## Context

The Phase 4 platform app needs an auth-aware route, but it should teach Angular security boundaries without turning into a full identity platform. A strong first slice stays small and makes the responsibilities visible.

## Objective

Guide learners toward a minimal auth feature plan that exposes route protection, session flow, authorization UX, and browser-server boundaries in one coherent slice.

## Core Idea

The secure account slice should answer a short list of concrete questions:

- Where does current auth state live?
- How does the router react when the user is anonymous, checking, authenticated, or expired?
- What request work belongs in an interceptor?
- Which permissions affect the UI, and which are enforced only by the server?
- Which behavior is browser-only and therefore must stay behind an explicit boundary?

Keeping the slice narrow is part of the exercise. A learner does not need MFA, password reset, account recovery, every identity provider, and complex RBAC matrices to learn Angular auth boundaries. One protected route, one unauthorized redirect, one session-expired path, and one permission-sensitive action are enough to create real engineering decisions.

## Example

For the platform app, a small slice could protect `/account`, expose a current-user service, attach credentials through an interceptor, and include one permission-sensitive action such as editing notification preferences. The route shows a useful signed-out redirect, the UI explains unavailable actions, and any browser-only preference remains separate from the session credential itself.

## Mistakes To Avoid

- Expanding the first auth slice until the teaching goal disappears into identity product complexity.
- Forgetting to define how session expiry should look to the user.
- Mixing non-sensitive browser preferences with actual security credentials.

## Review Prompt

What is the smallest auth-aware Angular slice that still teaches protected routing, session failure handling, and server-enforced authorization clearly?