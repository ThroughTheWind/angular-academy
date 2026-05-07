# Gotchas

- Do not treat every repeated template fragment as a directive problem; sometimes the real fix is clearer markup or a child component.
- Do not use pipes to encode business rules or mutate application meaning.
- Be careful with structural changes because adding or removing DOM nodes can affect layout, focus flow, and accessibility.
- A custom directive should have a narrow responsibility that can be described without mentioning unrelated component state.