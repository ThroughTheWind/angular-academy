# Solution: Refactor A Crowded Template

## Recommended Structure

Keep domain decisions in the component, keep structural display decisions in built-in control flow, move repeated interactive row behavior into a directive, and move repeated label formatting into a pipe.

## Why This Structure Works

The component still owns the meaning of the data: whether a task is overdue, whether it is blocked, and which rows are actionable. That keeps application reasoning in one place.

Built-in control flow such as `@if` remains the best fit for conditional markup because the learner already has a readable way to add or remove DOM sections. A custom structural directive would add cost here without teaching a better decision.

A custom attribute directive is justified when several rows repeat the same hover, focus, or state-driven visual behavior. That gives the repeated interaction one owner without pretending it is domain logic.

A custom pipe is justified when the template repeatedly formats display labels like remaining time, priority labels, or short status text. The pipe keeps representation concerns close to the template without mutating the data model.

## Alternative Valid Choices

It is also valid to avoid a custom directive if the repeated behavior only appears once or twice and plain classes remain clearer. Likewise, a pipe is not mandatory if a built-in pipe or a simple preformatted view model already makes the template readable.

## Angular-Specific Judgment

Angular gives you directives and pipes so the template can stay expressive without collapsing into unreadable inline logic. The engineering judgment is deciding whether extraction reduces noise or merely moves it elsewhere.