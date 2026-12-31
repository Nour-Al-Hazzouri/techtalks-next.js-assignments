# Assignment 1 — Instructor Review & Fixes

## What Went Well

- Clean route groups, each with its own layout.
- Admin redirects work in both directions.
- `README.md` clearly distinguishes what you wrote yourself vs. what AI generated — keep doing this.

---

## Fixes (Most Important First)

- [x] **1. Fix failing production build (`pnpm build`)**
  - Currently stops on `/clubs/debate/events/[id]`.
  - With `cacheComponents` enabled, reading `params` outside a `<Suspense>` boundary blocks prerendering.
  - Wrap the `params`-reading part in `<Suspense>`, or export `instant = false` (as done in the `[...slug]` page).
  - Apply to all four event pages.

  - **My note:** I see what happened. With `cacheComponents` enabled, Next.js prerenders the static shell to save time and resources. Dynamic data (`params`) can't be prerendered, so `<Suspense>` is required to mark the dynamic part while letting the static shell render.
  - _(Applied `<Suspense>` to all four club event pages.)_

- [x] **2. Fix typo in Robotics route (`/clubs/robotics` 404)**
  - The folder is named `robitics` instead of `robotics`.
  - Rename it everywhere to match the brief (`/clubs/robotics`).

  - **My note:** I actually did notice this issue while working on the assignment and thought I had fixed it. Not sure if I just forgot to rename it, the agent missed it, or I didn't explicitly ask it to fix it.

- [x] **3. Consolidate club folders into a single `clubs/[slug]` route**
  - Replace the four separate club folders (16 nearly identical pages) with one dynamic `clubs/[slug]` route.
  - Store club data in a single data file.
  - Call `notFound()` when the slug does not exist.
  - Remove the `[...slug]` page and the hardcoded slug list in `ClubTabs` (no longer needed).

  - **My note:** My static-folder approach contradicted the reason Next.js dynamic routes exist. Even though it rendered the right pages for now, adding or removing clubs meant duplicating/editing 4 files per club plus updating `ClubTabs`. Moving to a single `[slug]` route backed by one data file keeps all club routes and data in one place.

- [x] **4. Show the active club name in the banner**
  - Currently the banner always says `"Campus Clubs"`.
  - Inside a club route, it should display that club's name.
  - Add a `layout.tsx` inside `clubs/[slug]` to handle this.

- [x] **5. Back events with real data**
  - `/clubs/debate/events/9999` currently opens a page for a nonexistent event.
  - The Events tab does not link to any events.
  - Wire up real event data, link to events from the Events tab, and handle missing events properly.

  - **My note:** I actually misunderstood the requirement here. I had thought I should be able to render a page for any event ID the user searches for, but it's not logical for any entered ID to be a valid event — that was more of a design error. Events are now backed by real data in `lib/events.ts`, linked from each club's Events tab, and missing IDs render an event not available page via `notFound()`.

- [x] **6. Harden `proxy.ts` and handle invalid logins**
  - `proxy.ts` currently only checks that the cookie exists, so any value grants access to `/admin`.
  - Verify that the cookie value matches a real admin.
  - Show an error message on wrong login credentials instead of redirecting to `/clubs`.

  - **My note:** Any user can browser clubs, but an error message appears if credentials are incorrect based on admin users' information.

---

## Challenge

- [x] **Rewrite `proxy.ts` yourself without AI.**
  - Since you noted `proxy.ts` was beyond your comfort level, delete it and write it from scratch (~25 lines) so you understand it completely.
  - See [proxy-guide.md](./proxy-guide.md) for the step-by-step plain-English breakdown, my summary, and AI usage disclosure.

---

## Follow-Up Review Fixes

- [x] **1. Update `README.md` (`proxy.ts` and `[...slug]`)**
  - Updated the README notes (keeping the original history) to reflect that `proxy.ts` was rewritten from scratch and is no longer beyond my comfort level, and that `[...slug]` was removed when consolidating into `clubs/[slug]`.

- [x] **2. Count upcoming events from data instead of hardcoding `12`**
  - Updated `app/(admin)/admin/page.tsx` to display `EVENTS.length` (`8`) from `lib/events.ts` instead of the hardcoded `"12"`.

  - **My note:** I see, should've used the array's size instead of hardcoding a value.

- [x] **3. Sign/encrypt the session cookie with `iron-session`**
  - Replaced the raw `"admin-1"` cookie value with an encrypted `iron-session` cookie (`lib/auth.ts`), updating `loginAction`, `logoutAction`, and `proxy.ts`.

---

## Follow-Up Review Fixes #2

- [x] **1. Remove hardcoded fallback `SESSION_SECRET` in `lib/auth.ts`**
  - Removed the fallback password written in code so that if `SESSION_SECRET` is missing, `lib/auth.ts` throws an error instead of allowing anyone reading the public repo to forge an admin cookie.
  - Added `.env.local.example` documenting the required `SESSION_SECRET` variable so anyone cloning the repo knows what to configure in `.env.local` to build and run the app.

  - **My note:** I see — the AI originally added a fallback hardcoded secret because there was no `.env.local` file, allowing the app to build. After removing the fallback, `pnpm build` failed until I created a real `.env.local` with `SESSION_SECRET`. I added `.env.local.example` so anyone else can easily set up `.env.local` and build the app.

---

## Before Resubmitting

- [x] Run `pnpm build` before submitting (dev mode hides issues like #1).
