# Exercise Workflow

Use this workflow whenever you create or upgrade a learner exercise in the repository.

## 1. Confirm The Teaching Goal

Before touching code, answer these questions:

- Which module or phase does this exercise belong to?
- Which learner decisions should the exercise force?
- Which topics are intentionally out of scope?

If the exercise depends on concepts from a later module, narrow it before implementation.

## 2. Decide The Exercise Shape

Choose the smallest valid exercise surface:

- brief-only exercise for planning or reasoning
- runnable starter and runnable solution pair for implementation work
- debugging/refactoring exercise when the learning goal is diagnosis rather than greenfield building

For Angular Academy, prefer runnable starter and solution pairs once the learner is expected to write or refactor Angular code.

## 3. Create Or Reuse The Workspace Surface

When the exercise is runnable:

- keep the learner project under `exercises/<id>/starter`
- keep the instructor solution under `exercises/<id>/solution`
- keep both on the same Angular major and package-manager baseline as the repository

Do not let the solution drift into a different architecture than the starter unless the learning goal explicitly requires that contrast.

## 4. Write The Learner Brief

Every exercise should state:

- the problem to solve
- the expected outcome
- acceptance criteria
- constraints
- common pitfalls
- how to validate the result

If the learner needs to preserve part of the existing implementation, say that explicitly.

## 5. Keep Starter And Solution Aligned

The starter and solution should be easy to compare.

- keep the same feature goal
- keep the same data shape unless the solution teaches why a change was needed
- avoid introducing extra libraries or architectural layers in the solution without a teaching reason

The solution should demonstrate better structure, not a completely different problem.

## 6. Validate The Runnable Surface

For runnable Angular exercises:

1. install dependencies from the repository root
2. build the starter package
3. build the solution package
4. update any root validation script or workflow if the new exercise is part of the validated baseline

If the exercise is not yet included in root validation, note that clearly in the exercise README.

## 7. Update Discovery Docs

When an exercise becomes part of the expected learning path, update the relevant docs:

- `README.md` if the learner entry flow changes materially
- `docs/README.md`
- `docs/IMPLEMENTATION_BACKLOG.md`
- module `README.md`
- `exercises/README.md`
- exercise set `README.md`
- `apps/README.md` and checkpoint app docs if the exercise feeds into a checkpoint

The related module `README.md` should link the exact runnable exercise set instead of only describing the practice in abstract terms.

## 8. Declare The Exercise Ready

An exercise is ready only when:

- the brief is concrete
- the starter and solution both build, when runnable
- the difference between starter and solution teaches something meaningful
- the backlog and related docs reflect the current state