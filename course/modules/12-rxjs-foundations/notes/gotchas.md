# Gotchas

- Writing a dense operator chain does not prove the stream shape is correct.
- `AsyncPipe` solves subscription lifetime only when the template truly owns the value.
- `switchMap` is useful when newer intent replaces older work, not as a default for every request.
- A stale UI can come from missing cancellation even when the network is behaving normally.
- RxJS foundations should reduce duplicated async ownership, not move every piece of state into one stream.