# Gotchas

- If templates know raw API field names, the data-access boundary is probably too weak.
- Loading and error states are feature design concerns, not just incidental booleans.
- Avoid introducing advanced reactive composition here if the real lesson is simple ownership and mapping.
- A data-access service should not decide screen wording or visual empty-state behavior.