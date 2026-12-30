# AI Brainstorming — Clinic Booking API (`assignment-3`)

> Working document to finalize our plan before implementing the API.

---

## 1. Fixed Requirements (from assignment brief)

- **Stack:** Next.js 16 Route Handlers (`route.ts`), using Session 10 patterns (`NextResponse` / `Response.json`, `lib/` in-memory array, `Math.max(...) + 1` numeric IDs).
- **Reference pattern:** Mirror the `GET` / `POST` structure from [`assignment-2/app/api/courses/route.ts`](../../assignment-2/app/api/courses/route.ts) (adapted for appointments).
- **Data shape (`lib/appointments.ts`):**
  ```ts
  export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

  export type Appointment = {
    id: number;
    patient: string;
    service: string;
    date: string;   // e.g. "2027-01-05"
    time: string;   // e.g. "10:00"
    status: AppointmentStatus;
  };
  ```
- **Endpoints:**
  - `GET /api/appointments` → `200`
  - `POST /api/appointments` → `201` (`400` missing/invalid field, `409` conflict)
  - `GET /api/appointments/[id]` → `200` (`404` not found)
  - `PATCH /api/appointments/[id]` → `200` (`400` invalid status, `404` not found)
  - `DELETE /api/appointments/[id]` → `204` (`404` not found)

---

## 2. Conflict Detection (`409 Conflict`)

- **Agreed direction:** A doctor can have multiple appointments on the same `date`, but not at overlapping `time`s.
- **Cancelled appointments:** _Open question_ — Should a `cancelled` appointment free up its slot for a new booking? (Usually **yes**: only compare against appointments where `status !== "cancelled"`.)
- **How to compare times:** Convert `"HH:MM"` strings to total minutes since midnight (`hours * 60 + minutes`), then check:
  ```ts
  Math.abs(existingMinutes - requestedMinutes) < MIN_GAP_MINUTES
  ```
  If `true` on the same `date` (and existing appointment is not `cancelled`), return `409 Conflict`.

---

## 3. Real-World Appointment Durations & Buffer Times

From real-world clinic scheduling guidelines:
- **Routine / short visits (medical):** 10–15 minutes
- **Standard / comprehensive visits (medical):** 20–30 minutes
- **Extended visits / procedures:** 45–60 minutes
- **Explicit buffer between patients:** 2–5 min for short slots, 5–10 min for longer visits (for room turnover, charting, and absorbing minor delays).

### Options for Dr. Rana's dental clinic (`MIN_GAP_MINUTES`)

| Option | Rule | Example (`10:00` booked) | Pros / Cons |
| :--- | :--- | :--- | :--- |
| **A. Flat 30 min gap** (matches your suggestion) | Every appointment reserves 30 min | `10:00`–`10:29` blocked; next valid is `10:30` | Simple, predictable, easy to explain in `AI-LOG.md` |
| **B. Flat 45 or 60 min gap** | More realistic for dental cleanings (visit + sterilization) | `10:00`–`10:44` or `10:59` blocked | Safer turnover, fewer daily slots |
| **C. Per-service duration + buffer** | e.g., Consultation = 20+5, Cleaning = 45+10 | Depends on `service` | Most realistic, slightly more complex logic |

---

## 4. Open Decisions to Agree On

1. Which `MIN_GAP_MINUTES` option should we use? (**A: 30 min**, **B: 45/60 min**, or **C: per-service**?)
2. Should `status: "cancelled"` free up the slot for new bookings? (Recommended: **yes**.)
3. Should `POST` default `status` to `"pending"` when omitted, or require it? (Recommended: default to `"pending"`.)
4. Should we also validate `date` (`YYYY-MM-DD`) and `time` (`HH:MM`) formats? (Recommended: **yes**, return `400` if invalid.)

---

## 5. Discussion & Final Agreement

After reviewing the options above, we agreed on the following:

1. **Appointment gap:** Use a flat **30-minute** gap (`MIN_GAP_MINUTES = 30`). It keeps the API functional without adding unnecessary complexity for this assignment.
2. **Cancelled slots:** Cancelled appointments **free up** their slot, so a new booking can reuse that `date` and `time` (`status !== "cancelled"`).
3. **Default status:** `POST` defaults `status` to `"pending"` even if it is omitted from the JSON body.
4. **Date & time validation:** Strictly validate `date` (`YYYY-MM-DD`) and `time` (`HH:MM`), returning `400` on invalid input.
