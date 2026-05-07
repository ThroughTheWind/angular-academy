# Local Tooling Verification

## Context

Before Angular becomes the focus, the learner needs a working local environment that can support Angular 21 projects without version drift or workflow confusion.

## Objective

Verify the local development environment and practice the minimum command-line workflow that later Angular lessons will rely on.

## Core Idea

This is a guided implementation lesson because the learner is not just reading about tooling. They are confirming that Node.js, pnpm, Git, and the editor setup are ready for real Angular work.

## Guided Walkthrough

1. Confirm the installed Node.js version is in a supported Angular 21 range.
2. Confirm `pnpm` is available and matches the repository baseline.
3. Confirm Git is installed and available in the shell.
4. Open the repository in VS Code and verify the recommended extensions are available.
5. Run the repository validation command and confirm it succeeds.
6. Record anything missing or out of date before moving on.

## Mistakes To Avoid

- Continuing with an unsupported Node.js version because the shell appears to work.
- Treating package-manager errors as Angular problems.
- Skipping version checks and discovering tooling problems only after Angular projects are created.

## Review Prompt

Explain why environment verification belongs before Angular lessons instead of during them.