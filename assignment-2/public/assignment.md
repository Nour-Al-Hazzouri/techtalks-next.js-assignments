# Assignment 2: Courses API Route

Code along with the recording, pause when needed, and complete the following on your own:

## Requirements

- Create a `GET` route that returns a list of courses.
- Add a `POST` route that adds a new course.
- If the title/name is missing, return a `400` error with a clear message.
- Push the project to GitHub and reply to the email with your repository link. (If you get stuck, reply with the error — that counts too!)

## Solution Notes

- Implemented in [route.ts](../app/api/courses/route.ts):
  - `GET` returns all courses in JSON format.
  - `POST` reads the request body, checks for `name`, returns the created entry with an automatically generated `id` and status `201`, or returns status `400` with an error message if `name` is missing.
