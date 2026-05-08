# Gotchas

- SSR success does not prove hydration correctness.
- Browser-only code becomes dangerous when it leaks into shared rendering paths.
- Prerendering and SSR solve different route problems.
- Transfer-state logic should be explicit enough that contributors can explain it.
- The first SSR slice should teach one clear boundary, not every platform concern at once.