# Exercise: Choose The Service Boundary

## Target Outcome

You are reviewing a feature whose main component currently owns local filter state, derived counts, persistence to storage, and the same task selection logic needed by multiple child components. Your goal is to decide what should move into a service, what should remain in the component, and what provider scope best matches the feature.

## Constraints

- Keep view composition and direct template event wiring in the component.
- Move only responsibilities that gain a clearer long-term owner in a service.
- Choose a provider scope based on the required lifetime of the state.
- Do not treat the service as a generic utility dump.

## Acceptance Criteria

- You identify at least two responsibilities that should move into a service.
- You identify at least two responsibilities that should remain in the component.
- You justify the chosen provider scope in terms of state lifetime and sharing.
- You explain one risk of providing the service too broadly and one risk of providing it too narrowly.

## Debugging Angle

One likely bug is accidentally sharing mutable state across unrelated screens because the service was provided globally by habit. Another is recreating state on every feature mount because the service was scoped too narrowly. Explain which bug is more likely in your design and how you would detect it.

## Verification

Write your proposed service API in plain language and explain why each method or piece of state belongs there instead of in the component.