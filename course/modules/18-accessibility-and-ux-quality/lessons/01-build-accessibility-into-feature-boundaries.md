# Build Accessibility Into Feature Boundaries

## Context

Angular features often become inaccessible not because the team forgot about accessibility as a concept, but because ownership stayed unclear. Semantics drift in templates, routed transitions lose focus, and async feedback appears visually without becoming clear to keyboard or assistive-technology users.

## Objective

Teach accessibility as part of feature design so the learner can identify the boundary that actually owns the problem.

## Core Idea

Accessibility is easier to maintain when it is attached to the same boundaries that already own structure and behavior. Templates own semantic hierarchy and control labeling. Routed screens and conditional UI own focus transitions. Async feature flows own loading, success, and error feedback. When those boundaries are explicit, accessibility becomes part of ordinary Angular engineering instead of a separate late-stage checklist.

This matters because reactive and routed features can easily hide ownership gaps. A screen may render correct data and still be hard to navigate by keyboard. A dialog or drawer may look fine and still trap focus incorrectly. A loading state may exist visually and still fail to communicate meaningful change.

## Example

In a CRUD editor, the template might use generic containers where headings and form structure should communicate the page hierarchy. The route may navigate into an edit flow without moving focus to the page title or first meaningful control. These are not separate cosmetic issues. They are feature-boundary issues that Angular code already owns.

## Mistakes To Avoid

- Treating accessibility as something automated tooling will discover later.
- Adding ARIA attributes where semantic HTML would already solve the problem.
- Assuming visible feedback is automatically clear to every user.

## Review Prompt

When a routed Angular feature feels hard to navigate, what clues tell you the problem belongs to template structure, focus ownership, or async state feedback?