# Gotchas

- A neat-looking URL structure is not enough if the route tree does not match the feature model.
- Guards should answer access questions, not become mini-feature engines.
- Resolvers should prepare route-readiness data, not hide all asynchronous behavior.
- Routed components still own screen behavior even when navigation setup lives elsewhere.