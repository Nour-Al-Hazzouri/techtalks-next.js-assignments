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

---

## Mistakes AI Made & Fixes

### 1. Empty `[id]/route.ts` broke `pnpm build`

AI left `app/api/appointments/[id]/route.ts` with only a comment, which caused TypeScript to fail during `next build`:

```text
.next/types/validator.ts(75,39): error TS2306: File '/home/nour-al-hazzouri/Projects/TechTalks Next.js Bootcamp/assignment-3/app/api/appointments/[id]/route.ts' is not a module.
Failed to type check.
```

**Fix:** Added minimal boilerplate `GET` handler (`501 Not Implemented`) so Next.js recognizes the file as a valid route module until `GET`, `PATCH`, and `DELETE` are implemented.

---

## How the `409` Conflict Check Works

_(To be written in my own words once finalized.)_
