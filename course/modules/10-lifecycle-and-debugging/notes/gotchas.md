# Gotchas

- Logging every lifecycle hook is not useful if you do not know what question you are trying to answer.
- A duplicated API call can come from duplicated component setup, not only from a faulty service.
- DOM measurement, focus management, and third-party widget setup often fail because the view is not ready yet.
- Cleanup bugs frequently stay hidden until routing or conditional rendering destroys and recreates the component.
- Debugging gets easier when you can reproduce the bug in the fewest possible steps.