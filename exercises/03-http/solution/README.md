# HTTP Exercise Solution

This is the reviewed Angular 21 solution for the HTTP and data-access exercise.

## Why This Solution Works

1. the root component still owns loading, empty, and error presentation
2. a dedicated data-access service owns the `HttpClient` call and API-to-UI mapping
3. raw API field names stop leaking into the component and child-component inputs
4. the existing presentational component tree stays aligned with the starter

## Commands

- Start: `pnpm start`
- Build: `pnpm build`
