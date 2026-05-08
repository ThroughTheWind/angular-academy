# Module Workflow

Use this workflow whenever you create a new module or harden an existing draft into a complete learning slice.

## 1. Confirm The Sequence Slot

- Verify the module belongs in `docs/CURRICULUM.md`.
- Verify the work is represented in `docs/IMPLEMENTATION_BACKLOG.md`.
- Confirm the module does not duplicate a nearby module's core topic.

## 2. Create The Module Surface

Start from `course/modules/_templates/` and create a numbered module directory with:

- `module.yaml`
- `README.md`
- `lessons/`
- `exercises/`
- `solutions/`
- `notes/`

## 3. Fill Module Metadata First

Before writing lesson prose, complete `module.yaml` with:

- id
- title
- phase
- level
- status
- prerequisites
- outcomes
- topics
- lessons
- exercise_count
- checkpoint reference, if relevant

This step prevents the lesson set from drifting away from the curriculum.

## 4. Write The Minimum Teachable Slice

Do not try to write everything the topic could ever include. Reach the minimum complete teaching slice first:

- at least one concept lesson
- at least one guided implementation lesson
- at least one exercise brief
- at least one reviewed solution note
- at least one gotchas note
- `notes/completion-checklist.md`

## 5. Keep The Scope Honest

Use these rules while authoring:

- if the module starts covering two major ideas, split it
- if an exercise needs services, routing, or remote data before the curriculum reaches them, narrow the exercise
- if the solution introduces abstractions the learner cannot justify yet, simplify it

## 6. Update Discovery Surfaces

When a new module becomes real, update the surrounding discovery docs as needed:

- `README.md` when the learner entry flow changes materially
- `docs/README.md`
- `docs/CURRICULUM.md`
- `docs/LEARNING_PATHS.md`
- `docs/IMPLEMENTATION_BACKLOG.md`
- `exercises/README.md` when the module gains a runnable exercise set
- `apps/README.md` when the module feeds a checkpoint or planned app surface
- the module `README.md` with an explicit runnable-exercise or app link when one exists
- related exercise or checkpoint app docs

## 7. Validate Immediately

Run the smallest relevant checks before moving to the next module:

1. `pnpm validate`
2. if the module includes a runnable exercise or app, build that specific package
3. update the backlog status only after the validation step passes

## 8. Declare The Module Ready

A module is ready for the next backlog slice only when:

- the validator passes
- the module satisfies the repository's module done criteria
- the teaching story is coherent without needing verbal explanation outside the repo

Use `docs/MILESTONE_1_REVIEW.md` when the work contributes to the beginner-path milestone.