# Assignment 2 — Instructor Review & Fixes

## Courses API

`GET` works, and a missing `name` returns `400`. But try this: `POST` a new course, then call `GET` again. Your course isn't there. You return it, but you never add it to the array. One line fixes it. Find it yourself, no AI :)

---

## Fixes

- [x] **1. Persist the new course in the `courses` array**
  - Currently `POST` returns the new course without adding it to the array, so a follow-up `GET` doesn't include it.
  - Find the one-line fix yourself (no AI).

  - **My note:** I just need to push the received `POST` body data into the array. To do it consistently, I defined `type Course` (using `crypto.randomUUID()` for `id`) and added checks to reject invalid data such as `"123"` or `" "`.
  - **My Google queries** _(no AI used to generate code; answers were shown by Google AI Overview)_:
    - `how to make a type in ts`
    - `how to make array based on created type`
    - `what does .trim do in ts`
    - `Does it return an error if value isn't string or if it start with int or anything making string unacceptable as a value?`
    - `how to check if data is a proper string in ts`
    - `I'm passing "123" and it's getting accepted even though I'm using === with typeof String` _(checking how to detect integers passed as strings)_

- [x] **2. Use `title` instead of `name`**
  - Match the brief by accepting and validating `title` instead of `name`.

- [x] **3. Validate that `title` is a non-empty string**
  - Currently a value made only of spaces is accepted, and so is the number `123`.
  - Check that it is text (`string`) and trim it.

- [x] **4. Handle broken JSON with a `400`**
  - Currently malformed JSON returns a `500`.
  - Catch the parse error and return a `400`.

  - **My note:** Checked Google for the proper conditions to verify the JSON shape, then wrote the rest of the checks myself and tested:
    - `GET`: functional
    - `POST`:
      - Valid data: functional
      - Invalid `title`: returns `400`
      - Invalid `title` data type: returns `400`
      - Invalid JSON format: returns `500`

---

## AI Fix Overview

- Used AI to fix the final edge-case bugs in [route.ts](../app/api/courses/route.ts):
  1. Wrapped `await request.json()` in a `try / catch` and changed the invalid JSON status code from `500` to `400`.
  2. Replaced `body.title.trim() <= 0` with `title.trim().length === 0` (and saved the trimmed `title`).
- My code was already mostly functional when I asked AI to double check it.

---

## Lesson

Don't trust the `201`. Always check that the data really changed.

> **Additional note:** I spent 1 hour making sure broken JSON returned `status: 500`, only to realize the review actually asked for `400`. I frequently misunderstand the question and find out halfway through the code or even after finishing XD

---

## Follow-Up Review Fixes

- [x] **1. Allow numeric strings like `"2048"` as `title`**
  - New courses are saved now, but `"2048"` was rejected because `!Number.isNaN(Number(title))` blocked any text that looks like a number.
  - Removed the numeric-string check in `app/api/courses/route.ts` so validation only checks that `title` is a non-empty string (`typeof title === "string"` and `title.trim().length > 0`).
