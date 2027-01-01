# Campus Clubs — Next.js App Router Assignment

## Status

Complete

A university student council web application built with Next.js (App Router) and Tailwind CSS.

> **Exercise Specification:** See [public/campus-clubs.md](./public/campus-clubs.md) for the full assignment prompt and requirements.
>
> **Review & Fixes:** See [public/review-fixes.md](./public/review-fixes.md) for instructor review feedback, completed fixes, and the `proxy.ts` challenge.

---

## Project Structure & Features

- **Route Groups:** Organized into `(public)`, `(auth)`, and `(admin)` route groups to separate layouts and navigation:
  - `(public)` — Home (`/`), clubs directory (`/clubs`), individual club pages (`/clubs/debate`, `/clubs/hiking`, `/clubs/photography`, `/clubs/robotics`) with shared banner/tabs (_About_, _Events_, _Members_), event detail pages (`/clubs/<club>/events/[id]`), and a custom club `not-found.tsx`.
  - `(auth)` — Shared centered card layout without the public navbar for `/login` and `/register`.
  - `(admin)` — Admin dashboard (`/admin`), `/admin/clubs`, and `/admin/events` sharing the `AdminSidebar` layout with logout support.
- **Authentication & Route Protection:**
  - Two mock admin accounts are defined in `lib/users.ts` (`ADMIN_USERS`) to test authorization.
  - Submitting `/login` with credentials matching `ADMIN_USERS` sets an `admin_session` cookie and redirects to `/admin`; any other credentials are treated as a regular user and redirect to `/clubs`.
  - `proxy.ts` (Next.js 16's middleware convention) redirects unauthenticated requests under `/admin/*` to `/login`, and redirects already-authenticated admins visiting `/login` to `/admin`.
  - Logging out from the admin sidebar deletes the `admin_session` cookie and redirects to `/login`.

---

## Development Notes

- **Done Manually:**
  - Organized routes into `(public)`, `(auth)`, and `(admin)` groups and used `layout.tsx` in each group to render the appropriate shared components (`ClubBanner`, `AuthCard`, `AdminSidebar`).
  - Built the initial club directories, `page.tsx` files, and async `[id]` dynamic route logic to read `params` from the URL.
- **AI-Assisted:**
  - Generated repetitive club/event pages after verifying the initial structure, plus Tailwind CSS styling.
  - Generated `proxy.ts` and session cookie handling (`admin_session` in `lib/users.ts`) for `/admin` protection and login/logout redirects, as writing Next.js 16 `proxy.ts` from scratch was beyond my current comfort level. **Updated:** Rewrote `proxy.ts` from scratch after completing the review challenge, and updated `admin_session` to be encrypted with `iron-session` (`lib/auth.ts`), which requires `SESSION_SECRET` to be set (throws an error if missing).
  - Generated design and styling completely (not relevant to learning next.js as a framework)
  - Introduced `[...slug]/page.tsx` to trigger `clubs/not-found.tsx`. **Updated:** Removed `[...slug]/page.tsx` after consolidating the four club folders into the single dynamic `clubs/[slug]` route with `notFound()`.
  - Updated the admin dashboard upcoming events stat to count dynamically from `EVENTS.length` (`lib/events.ts`) instead of hardcoding `12`.
- **What I Learned:**
  - How route specificity gives explicit folders priority over catch-all `[...slug]` routes.

---

## Getting Started

Run the development server from `assignment-1/`:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
