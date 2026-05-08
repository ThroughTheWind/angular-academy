# Choose Guards, Interceptors, And Authorization UI Deliberately

## Context

Once auth enters a codebase, teams often duplicate redirect logic in components, guards, and interceptors until nobody can explain which layer owns a failure. Angular provides routing and HTTP extension points, but they only help if each one answers a different question.

## Objective

Show how guards, interceptors, and component-level authorization UI should cooperate without collapsing into one large auth abstraction.

## Core Idea

Guards shape navigation behavior. They decide whether the user should reach a route, be redirected, or wait for a session check to complete. Interceptors shape request and response plumbing. They attach credentials, centralize some 401 or 403 handling, and keep repeated HTTP auth logic out of individual services. Components still matter, but mainly for rendering the right state once navigation succeeds.

In Angular, `canMatch` is useful when an inaccessible route tree should not even be matched or lazy-loaded for the current user. `canActivate` is useful when the route can be considered, but final access still depends on current session state. Neither replaces server authorization. They improve navigation flow and user feedback.

Interceptors can centralize credential attachment and session-expired recovery, but they should not become a grab bag for every auth decision. If an interceptor performs complex permission branching, rewrites feature behavior, or hides every failure from the caller, it becomes harder to reason about the app. Keep it focused on cross-cutting HTTP concerns.

Client-side authorization UI is still valuable. Hiding an unavailable action, disabling a control until the right permission is present, or explaining why an action is unavailable improves clarity. It does not secure the system. The API must still reject unauthorized actions.

## Example

The future `/account` route can use a guard to redirect anonymous users to a sign-in page with a return URL. An interceptor can attach credentials and clear local auth state if the backend reports session expiry. Inside the account page, a billing-management action can stay hidden or disabled for read-only users, but the billing endpoint still enforces the permission even if a malicious client reveals the button.

## Mistakes To Avoid

- Repeating the same redirect rules in components, guards, and interceptors.
- Using a guard as the only authorization check for sensitive server actions.
- Letting an interceptor quietly swallow auth failures that the feature should surface.

## Review Prompt

How would you divide responsibilities between a route guard, an HTTP interceptor, and an account component when a session expires during a protected workflow?