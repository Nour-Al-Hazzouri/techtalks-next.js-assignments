# Assignment 3 — Clinic Booking API

## Status

Complete

REST API for Dr. Rana's dental clinic built with Next.js 16 Route Handlers to prevent double bookings.

> **Live Browser View:** Open `http://localhost:3000/appointments` (or click **View Appointments** from `/`) to see live entries and hit **Reload** after testing endpoints for easier assessment.
>
> **Review & Fixes:** See [public/instructor-review.md](./public/instructor-review.md) for instructor review feedback, completed fixes, and notes.

## Context Files

- [Session 10 — Next.js Route Handlers and REST APIs](./public/10-%20Session%2010%20-%20Next.js%20Route%20Handlers%20and%20REST%20APIs.md) — workshop notes used as reference.
- [Assignment Clinic Booking API](./public/Assignment%20Clinic%20Booking%20API.md) — assignment brief and requirements.
- [assignment-2/app/api/courses/route.ts](../assignment-2/app/api/courses/route.ts) — existing `GET`/`POST` pattern adapted for this API.

## AI Workflow & Testing

- [How I planned this with AI](./public/AI%20Brainstorming.md) — planning notes, conflict strategy, and agreed decisions.
- [AI-LOG.md](./public/AI-LOG.md) — prompts used, AI mistakes & fixes, and how the `409` conflict check works.
- [MOCK-DATA.md](./public/MOCK-DATA.md) — ready-to-copy JSON snippets for testing all endpoints in Thunder Client.

## Folder Structure

- [app/api/appointments/route.ts](./app/api/appointments/route.ts) — `GET` (list all) and `POST` (create with validation & `409` check).
- [app/api/appointments/[id]/route.ts](./app/api/appointments/%5Bid%5D/route.ts) — `GET` (by ID), `PATCH` (partial update), `PUT` (full replace), and `DELETE` (`splice`).
- [app/lib/appointments.ts](./app/lib/appointments.ts) — `Appointment` type, `AppointmentStatus` union, `ALLOWED_STATUSES`, `MIN_GAP_MINUTES`, and in-memory `appointments` array.
- [app/lib/logic](./app/lib/logic) — reusable single-purpose helper modules (`parseId.ts`, `toMinutes.ts`, `isValidDate.ts`, `isValidTime.ts`, `hasSlotConflict.ts`).

## Endpoints

| Method   | Endpoint                  | Description            | Success Status |
| :------- | :------------------------ | :--------------------- | :------------- |
| `GET`    | `/api/appointments`       | List all appointments  | `200`          |
| `POST`   | `/api/appointments`       | Book a new appointment | `201`          |
| `GET`    | `/api/appointments/[id]`  | Get one appointment    | `200`          |
| `PATCH`  | `/api/appointments/[id]`  | Partially update       | `200`          |
| `PUT`    | `/api/appointments/[id]`  | Replace appointment    | `200`          |
| `DELETE` | `/api/appointments/[id]`  | Delete appointment     | `204`          |

## Review Fixes

- **Reject past dates:** Updated [app/lib/logic/isValidDate.ts](./app/lib/logic/isValidDate.ts) to reject dates earlier than today (UTC `YYYY-MM-DD`), returning `400` across `POST`, `PATCH`, and `PUT`.
- **Fix lint error in `/appointments`:** Moved the initial fetch in [app/appointments/page.tsx](./app/appointments/page.tsx) into an async `fetchInitial` function inside `useEffect` (with a `cancelled` flag) to resolve `react-hooks/set-state-in-effect`.

## Run Locally

```bash
pnpm dev
```

Base URL: `http://localhost:3000`
