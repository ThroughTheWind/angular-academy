# Solution: Design A Foundation Test Plan

## Recommended Approach

Start from the most valuable feature behavior, then distribute coverage across the smallest set of boundaries that each answer a distinct question. The first testing slice should protect logic, UI behavior, and one Angular collaboration point without trying to prove the whole app in one file.

## Why This Structure Works

Angular testing gets expensive when every layer tries to prove everything. A structured test plan reduces that overlap. Pure or mostly pure logic can stay small. UI behavior can be proven where the component actually renders and reacts. Routing, HTTP, and injected collaboration can be proven where Angular is part of the behavior rather than where it is only incidental setup.

That keeps tests readable and durable. When a regression appears, the reviewer can ask which boundary failed instead of scanning several broad tests that all assert the same visible outcome in different ways.

## Alternative Valid Choices

Depending on the feature, a valid slice could include more router collaboration and less component focus, or more feature-level state testing and fewer isolated units. The important choice is making each test defend a distinct boundary instead of repeating the same confidence three times.

## Angular-Specific Judgment

Angular testing is strongest when TestBed, router setup, and HTTP fakes are used to reveal framework behavior only where the feature actually depends on it. Strong tests respect ownership boundaries in the same way strong production code does.

The runnable follow-up for this plan now lives at [exercises/06-testing/README.md](../../../../exercises/06-testing/README.md).