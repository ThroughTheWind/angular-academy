# Gotchas

- A route can be slow for more than one reason, and those reasons may need different fixes.
- Faster code is not automatically a better design if the complexity jump is unjustified.
- Lazy loading does not fix reactive churn.
- Reactive cleanup and render discipline still matter after bundle work lands.
- Performance advice that is not tied to evidence is usually just folklore.