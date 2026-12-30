# AI-LOG — Assignment 3 (Clinic Booking API)

## Prompts

### 1. Initial Planning & Conflict Strategy (2026-12-30)

> Using `Assignment Clinic Booking API.md` and `10- Session 10 - Next.js Route Handlers and REST APIs.md` as context (and mirroring the `GET`/`POST` pattern from `assignment-2/app/api/courses/route.ts`), plan the REST API for Dr. Rana's dental clinic.
>
> Key design topics to discuss in `public/AI Brainstorming.md` before coding:
> - **Conflict detection (`409`):** Allow multiple appointments per day, but prevent overlapping appointments using `date` + `time`.
> - **Types & storage:** Define a `Status` union (`"pending" | "confirmed" | "cancelled"`) and store the typed appointments array in `lib/appointments.ts`.
> - **Minimum spacing / buffer time:** Research real-world clinic appointment durations and buffer times so bookings like `10:00` and `10:05` are rejected.
>
> Also create this `AI-LOG.md` to track prompts under my supervision, starting with this entry.

### 2. Initial Folder Structure, Types & `GET`/`POST` (2026-12-30)

> Set up the initial structure under `app/`: `app/lib/appointments.ts`, `app/api/appointments/route.ts`, and an empty `app/api/appointments/[id]/route.ts`.
>
> Implement `appointments.ts` with the agreed types and in-memory array, and add `GET` and `POST` in `app/api/appointments/route.ts` following the `assignment-2` pattern with comments (adapted for appointments). Leave `[id]/route.ts` empty for now so I can review the structure first.

### 3. Dynamic Route Handlers (`GET`, `PATCH`, `PUT`, `DELETE`) (2026-12-30)

> Implement `app/api/appointments/[id]/route.ts` using `params` to parse the numeric ID from the URL:
> - `GET` — return the matching appointment (`200`), or `404` if not found.
> - `PATCH` — partially update only the provided valid fields (`200`).
> - `PUT` — replace the full appointment object (`200`).
> - `DELETE` — remove the entry with `splice` (`204`).
>
> Include full validation, status codes, `409` conflict checks, and clear comments.

---

## Mistakes AI Made & Fixes

### 1. Empty `[id]/route.ts` broke `pnpm build`

AI left `app/api/appointments/[id]/route.ts` with only a comment, which caused TypeScript to fail during `next build`:

```text
.next/types/validator.ts(75,39): error TS2306: File '/home/nour-al-hazzouri/Projects/TechTalks Next.js Bootcamp/assignment-3/app/api/appointments/[id]/route.ts' is not a module.
Failed to type check.
```

**Fix:** Added minimal boilerplate `GET` handler (`501 Not Implemented`) so Next.js recognizes the file as a valid route module until `GET`, `PATCH`, and `DELETE` are implemented.

### 2. Duplicated helper logic across route files

AI copied the same helper functions (`toMinutes`, `isValidDate`, `isValidTime`, conflict checking, and `ALLOWED_STATUSES`) into both `app/api/appointments/route.ts` and `app/api/appointments/[id]/route.ts`, violating separation of concerns and reusability.

**What I told AI to do:** Extract shared functions into separate modules (one file per function) and import them where needed instead of rewriting them.

**Fix:** Created `app/lib/logic/` with single-purpose modules (`parseId.ts`, `toMinutes.ts`, `isValidDate.ts`, `isValidTime.ts`, `hasSlotConflict.ts`), exported `ALLOWED_STATUSES` from `app/lib/appointments.ts`, and updated both route files to import and reuse them.

---

## How the `409` Conflict Check Works

First, the date is validated to make sure it follows one standard format (`YYYY-MM-DD`) and is a real calendar date, avoiding mismatches or formatting conflicts. Next, the time (`HH:MM`) is converted into minutes since midnight so it can be compared mathematically.

Using `Math.abs(existingMinutes - requestedMinutes) < 30`, the API checks active (non-cancelled) appointments on the same date (and skips the appointment's own ID during updates). If the gap between the two appointments is less than 30 minutes, it returns `409 Conflict` because two appointments cannot overlap or be too close together. If the gap is met against every active appointment on that day, the booking is allowed.

Overall, most of the code handles validation so bad formats or wrong data types cannot sneak in; the rest performs standard read, create, update, replace, or delete operations using the numeric ID parsed from the URL.
