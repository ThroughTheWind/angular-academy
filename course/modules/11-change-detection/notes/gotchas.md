# Gotchas

- OnPush reduces work only when inputs and local state changes are structured clearly.
- A slow page can come from expensive template work even when the number of checks is reasonable.
- Recreating arrays or objects too often makes identity tracking less effective.
- Stable list tracking matters even when the list looks visually correct.
- Performance fixes should follow evidence from triggers and hot paths, not folklore about what Angular is supposedly doing.