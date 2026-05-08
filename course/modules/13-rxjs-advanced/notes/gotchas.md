# Gotchas

- The most compact operator chain is often the hardest one to debug.
- `catchError` placement changes which part of the workflow survives failure.
- `mergeMap` can be technically correct and still create a confusing UI.
- Retry without a visible recovery rule is usually just hidden instability.
- Advanced RxJS should make async ownership clearer, not harder to explain.