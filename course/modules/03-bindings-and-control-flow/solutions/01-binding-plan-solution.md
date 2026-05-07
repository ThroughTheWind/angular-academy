# Binding Plan Solution Notes

## Summary

A strong solution maps each part of the UI to a clear binding choice and uses control flow to represent real view states rather than decorative variation.

## Key Decisions

- Use interpolation for straightforward text rendering.
- Use property binding when the DOM or a child component needs a real property value.
- Use event binding for user actions and reserve two-way binding for the small cases where it simplifies the learning story.

## Alternatives

- Some examples can avoid two-way binding entirely and still teach the same state flow well.