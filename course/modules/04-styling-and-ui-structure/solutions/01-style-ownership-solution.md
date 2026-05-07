# Style Ownership Solution Notes

## Summary

A strong solution keeps feature-specific styling close to the component that owns the markup and fixes structural problems before layering on more CSS.

## Key Decisions

- Keep feature-local styles local.
- Prefer semantic structure and clear layout before visual refinement.
- Treat responsive adjustments as part of the component's readability, not as an afterthought.

## Alternatives

- Some teams prefer shared utility classes earlier, but in this course that should only happen once repeated needs become obvious.