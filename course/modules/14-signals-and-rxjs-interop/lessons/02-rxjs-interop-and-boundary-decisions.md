# RxJS Interop And Boundary Decisions

## Context

Real Angular features rarely use only one reactive model. Once both signals and RxJS exist in a codebase, the harder question becomes where the boundary should sit and how many conversions the feature can tolerate before it becomes noisy.

## Objective

Teach how to bridge signals and Observables intentionally so interop clarifies state ownership instead of adding churn.

## Core Idea

Interop helpers such as `toSignal` and `toObservable` are useful when they mark a real boundary. For example, a feature may expose an HTTP-backed view-model stream from RxJS and convert it into a signal for local derived display logic. Or a signal-driven filter choice may become an Observable because the downstream workflow needs stream composition and cancellation. The problem is not conversion itself. The problem is converting back and forth without a clear ownership reason.

Effects also need restraint. They are best when something external must stay synchronized with signal state, such as logging, persistence, or imperative integration. They are a poor substitute for computed state or clear stream design. A feature that uses effects for every reactive change is usually hiding an unclear boundary.

## Example

A dashboard feature consumes a results stream from RxJS because refresh, polling, and error recovery still matter. It then converts the stable results into a signal so the component can compute selected-row summaries and display variants without piling more operators onto the transport stream. That is useful interop because the boundary is explicit and one-way.

## Mistakes To Avoid

- Converting the same value back and forth just to satisfy different APIs in the same file.
- Using effects where a computed value or a named stream would be clearer.
- Pretending interop erases the need to define which layer owns async recovery and concurrency.

## Review Prompt

What evidence tells you a signal-to-Observable or Observable-to-signal conversion marks a real boundary instead of patching over unclear design?