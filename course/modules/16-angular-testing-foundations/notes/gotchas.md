# Gotchas

- More test layers do not automatically mean more confidence.
- A large TestBed setup can hide an unclear test question.
- HTTP and router fakes are useful only if the feature behavior still stays visible.
- Async assertions should prove feature behavior, not merely that time passed.
- Good testing slices protect ownership boundaries instead of duplicating the same behavior everywhere.