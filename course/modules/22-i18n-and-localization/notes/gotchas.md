# Gotchas

- Localization fails early when visible text, metadata, and formatting ownership are separated inconsistently.
- String concatenation often creates translation problems before any i18n tool is chosen.
- Locale-aware formatting is part of localization, not an optional polish step.
- Browser-persisted locale preferences need a clear precedence relative to routing and server rendering.
- The first localization slice should prove ownership clearly instead of trying to cover every language and region.