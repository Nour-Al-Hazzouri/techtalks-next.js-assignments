# Assignment 3 — Instructor Review & Fixes

## Clinic API

I tried to break it, and it held up. Double bookings, 10:05 after 10:00, fake dates, broken JSON, restoring a cancelled booking into a taken slot: all rejected with the right code. You also added the 30-minute gap without being asked. That's thinking like the clinic, not just like a coder.

---

## Fixes

- [x] **1. Reject dates in the past**
  - Currently accepts a booking in `2020`.
  - Reject dates in the past.

- [x] **2. Fix lint error in `/appointments` (`setState` inside `useEffect`)**
  - The lint command shows one error in `/appointments`, about `setState` inside `useEffect`.
  - Read it, then explain to me why React warns about it.

  - **My note:** From what I understand, `useEffect` is used in order to trigger a specific functionality after React is done rendering the component. And `useState` actually does quite the opposite of re-rendering the component in order to render a new state once the state is updated. So, if `useState` is introduced inside of `useEffect`, in some cases they might trigger a cascading effect of updating state and re-rendering it, and might even cause an infinite loop, such as `while(true)`. So, we should be careful using them together.

---

## Review #2 (Final)

All four fixes work. Past dates are refused, `"2048"` is accepted, lint is clean, and the clubs project won't even build without the secret. That's exactly what I wanted.

Your `useEffect` explanation is right too: updating state causes another render, so doing it carelessly inside an effect can cascade.

- [x] **1. Compare dates in `Asia/Beirut` instead of UTC**
  - Dr. Rana is in Jounieh; between midnight and 2 AM, UTC still sees yesterday.
  - Updated `app/lib/logic/isValidDate.ts` with `isPastDate()` using `Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Beirut", ... })`.

- [x] **2. Return the real error message for past dates**
  - Previously returned `"invalid date (expected YYYY-MM-DD)"` even when the format was valid.
  - Updated `POST`, `PATCH`, and `PUT` handlers to return `"date cannot be in the past"` when `isPastDate()` is true.

---

## Follow-Up Review

- [x] **1. Reject past times on the current day (`Asia/Beirut`)**
  - A booking for 8 AM today was still accepted in the evening.
  - Added `isPastDateTime(date, time)` in `app/lib/logic/isValidDate.ts` using `Intl.DateTimeFormat` with `timeZone: "Asia/Beirut"` and `hourCycle: "h23"` (no UDP/NTP server needed).
  - Wired into `POST`, `PATCH` (when `date` or `time` is updated, while still allowing cancellations), and `PUT`.

- [x] **2. Additional edge-case hardening**
  - `hasSlotConflict.ts`: compares full UTC epoch minute deltas instead of requiring `existing.date === date`, closing the midnight-rollover gap (e.g., `23:45` vs `00:05` next day).
  - `parseId.ts`: rejects leading zeros, whitespace, and scientific notation with `/^[1-9]\d*$/` and `Number.isSafeInteger()`.
  - `appointments.ts`: replaced `Math.max(...) + 1` with a monotonic `getNextAppointmentId()` counter so deleted IDs are never reused.
