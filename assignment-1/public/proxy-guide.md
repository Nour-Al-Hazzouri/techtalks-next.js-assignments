# `proxy.ts` — Plain-English Guide

## AI Usage Disclosure (Prompt Used)

> per `assignment-1/public/review-fixes.md`, now I have to re-write `assignment-1/proxy.ts` without AI help.
> I will, but I definitely won't just rely on remembering all lines of code. This isn't understanding functionality.
> I need you to make me some sort of an .md file inside of `assignment-1/public` that breaks down what this file do, or its steps, in plain english, for me to attempt to write them, or at least search google for how to write each part, to make a complete proxy.ts based on steps, and not memorization.
> Also include this prompt on top of the file to clarify how my AI usage was for accomplishing the challenge to write proxy.ts

---

## Goal of `proxy.ts`

`proxy.ts` runs **before** a request reaches `/admin` (including nested routes like `/admin/...`) or `/login`.
Its only job is to check whether the visitor has a **valid admin cookie** and redirect them if they are in the wrong place:

- **Not logged in (or invalid cookie)** visiting `/admin` → redirect to `/login`.
- **Already logged in (valid cookie)** visiting `/login` → redirect to `/admin`.
- Everyone else → let the request continue normally.

---

## Heads-Up Before You Start

Right now, `proxy.ts` imports `{ users, AUTH_COOKIE } from "@/lib/users"`, **but `lib/users.ts` actually exports:**
- `AdminUser` (interface with `id`, `email`, `password`)
- `ADMIN_USERS` (array of admin objects)

So you'll need to decide/fix:
1. Import `ADMIN_USERS` instead of `users`.
2. Know what cookie name your login logic actually sets (either define and export `AUTH_COOKIE` from `lib/users.ts` or use the exact cookie name string used in your login/logout code).

---

## Step-by-Step Breakdown

### 1. Decide which routes the proxy runs on (`config.matcher`)
- Export a `config` object with a `matcher` array containing `"/admin/:path*"` and `"/login"`.
- This tells Next.js to only run `proxy` for those routes and ignore the rest of the app (like `/clubs`, static files, etc.).

### 2. Get the current path the user is trying to visit
- Inside `export function proxy(request: NextRequest)`, read the requested URL path (e.g., `/admin`, `/admin/settings`, or `/login`).

### 3. Read the auth cookie from the incoming request
- Look up the auth cookie by its name on the request's cookies object and get its **value** (a string, or `undefined` if it doesn't exist).

### 4. Check if the cookie value belongs to a real admin (the fix from review #6)
- Don't just check `if (cookie)` — anyone could fake a cookie with a random value.
- Check whether your `ADMIN_USERS` array actually contains an admin whose identifier (the value you store in the cookie, e.g. `id` or `email` — match whatever your login action stores) equals the cookie's value.
- Store the result as a simple boolean like `isValidAdmin`.

### 5. Handle visits to `/admin` (and sub-routes)
- Check if the current pathname starts with `"/admin"`.
- If it does **and** `isValidAdmin` is `false`:
  - Build a redirect URL pointing to `"/login"` using the incoming request's URL as the base.
  - Return a redirect response to that URL.

### 6. Handle visits to `/login`
- Check if the current pathname is `"/login"`.
- If it is **and** `isValidAdmin` is `true`:
  - Build a redirect URL pointing to `"/admin"` using the incoming request's URL as the base.
  - Return a redirect response to that URL.

### 7. Otherwise, let the request continue
- If neither redirect condition matched (valid admin on `/admin`, or not logged in on `/login`), return the "continue" response (`NextResponse.next()`).

---

## Quick Mental Check When You're Done

- Visiting `/admin` with **no cookie** → redirected to `/login`?
- Visiting `/admin` with a **fake cookie** (e.g., `anything`) → redirected to `/login`?
- Visiting `/admin` with a **real admin's cookie value** → loads `/admin`?
- Visiting `/login` with a **real admin's cookie value** → redirected to `/admin`?
- Visiting `/login` with **no cookie** or a **fake cookie** → stays on `/login`?
- Does `pnpm build` pass?

---

## My Summary & AI Usage Note

So basically, `proxy.ts` in simple words is getting the request, checking `pathName`, verifying cookie, comparing it to the actual admins ids (usually in db, currently as mock data), and then setting our rules based on the verified values (if it is an admin or not, what path is being navigated to, what route to navigate to if condition is met, etc.)
and if no condition is met, complete request normally, and the matcher's job is to watch the specific routes that activate this whole proxy.

**Note:** To be completely truthful, I did use Google AI while searching, but only asked for syntax over how to write specific functionality based on steps in the guide. But I did write the code by hand based on the syntax provided.
