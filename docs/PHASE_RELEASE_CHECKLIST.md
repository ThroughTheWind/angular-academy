# Phase Release Checklist

Use this checklist before declaring a phase or milestone complete.

## Curriculum Readiness

- all planned modules for the phase exist
- each module satisfies the repository's module done criteria
- prerequisites and learning-path references are still correct
- no module is hiding major missing topics behind placeholder prose

## Runnable Surface Readiness

- every exercise expected for the phase is present
- every runnable exercise package builds successfully
- every checkpoint or capstone app expected for the phase builds successfully
- any intentionally deferred runtime work is captured in the backlog

## Validation Readiness

- `pnpm validate` passes from the repository root
- CI reflects the current validated baseline
- new validation rules are stable enough that they help more than they distract

## Contributor Readiness

- the necessary workflow docs exist for the type of work in the phase
- the backlog reflects the real remaining work
- contributors can determine the next slice without verbal handoff

## Teaching Quality Readiness

- lessons explain tradeoffs, not only APIs
- exercises require reasoning, not only copying
- solutions explain why the chosen structure works
- the runnable examples reinforce the phase goals instead of introducing unrelated complexity

## Release Decision

Do not mark a phase complete until every section above is true or every exception is explicitly documented in the backlog.