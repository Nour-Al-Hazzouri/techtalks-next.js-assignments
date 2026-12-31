# Instructor Notes — Secrets, Client vs. Server & DevTools

Follow-up takeaways from the instructor's email after Session 10 (`assignment-3`).

---

## 1. Client vs. Server & Route Handlers

- **`route.ts`** is strictly server-only (never a React component / never `"use client"`).
- **Client side** should only contain what the user needs to see—never secret API keys.
- When calling an external API that requires a secret key:
  `Browser → your route.ts (server) → external API`
  The secret key stays on the server and never leaves in the response.

---

## 2. Inspecting the DevTools Network Tab

- The browser **Network tab** only shows requests made by **that browser tab**.
  - On `/appointments`, you see `GET /api/appointments`.
  - Requests sent from **Thunder Client** (e.g., `POST`, `PATCH`, `DELETE`) go directly to the server outside the browser, so they do not appear in DevTools.
- Filter by **Fetch/XHR** and check:
  - **Status:** Expected `200` (no unexpected `4xx`/`5xx`).
  - **Headers:** Only your own local/backend URL, no secret `Authorization` headers or leaked third-party keys.
  - **Response:** Only fields the client actually needs (`id`, `patient`, `service`, `date`, `time`, `status`).

---

## 3. Environment Variables (`.env`, `.env.local`, `.env.example`, `NEXT_PUBLIC_*`)

| File / Prefix | Committed to Git? | Purpose |
| :--- | :---: | :--- |
| `.env.local` | **Never** (gitignored) | Local secret keys for development/testing. Overrides `.env`. |
| `.env.example` | **Yes** | Template with variable names only (empty placeholders) so others know what to set. |
| `.env` | Optional (non-secrets) | Shared non-secret defaults in Next.js (in other frameworks/tools, often used more broadly). |
| `NEXT_PUBLIC_*` | — | **Public.** Next.js embeds it directly into browser JS even if placed in `.env.local`. Never use for secrets. |

- **Code never chooses the file** — it just reads `process.env.API_KEY`.
- **Production secrets** do **not** go in a `.env` file in Git; they are set directly in the hosting platform's Environment Variables dashboard (e.g., Vercel).

---

## 4. Checking `.next/static/` After a Build

A clean Network tab is a good sign, **not proof**—a key can still be baked into minified JS sent to the browser.

After running `pnpm build`:

### Terminal (`grep`)
```bash
grep -rn "YOUR_SECRET_VALUE" .next/static/
```
Or scan for common patterns:
```bash
grep -rniE "API_KEY|SECRET|sk-" .next/static/
```
- **No output** = clean.
- **Any match** = secret is exposed in the client bundle.

### VS Code Search
1. Press `Ctrl + Shift + F`.
2. Set **files to include** to `.next/static`.
3. Disable **Use Exclude Settings and Ignore Files** (since `.next` is in `.gitignore`).
4. Search for a unique fragment of your key.

---

## 5. GitHub & Final Habits

- **Never push secrets to GitHub** (if a key leaks, rotate/replace it immediately).
- **Read once more before you press send** — same rule for emails and code.
