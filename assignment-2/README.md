# Assignment 2

See the assignment prompt and solution notes in [public/assignment.md](./public/assignment.md).

## Folder Structure

- [app/api](./app/api) — API route folder structure supported by Next.js App Router.
- [app/lib](./app/lib) — Mock data (`courses` array) separated from `route.ts`.
- [app/api/courses/route.ts](./app/api/courses/route.ts) — Contains the `GET` and `POST` route handlers.

## AI Usage

Code was written alongside watching the recording, and no AI was used to generate code.
AI was used to debug one issue in [app/api/courses/route.ts](./app/api/courses/route.ts#L9), where the parameter type was `Response` instead of `Request`, preventing the build.
