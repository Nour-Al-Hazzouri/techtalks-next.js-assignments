# TechTalks Session 10 Assignment: REST API

## Stop the double bookings.

Dr. Rana runs a dental clinic in Jounieh. She takes bookings on WhatsApp, and two patients keep getting the same slot. Build the API that fixes it.

- **Deadline:** Saturday, 2 January 2027
- **Build with:** Next.js 16 + AI

---

## One appointment

```json
{
  "id": 1,
  "patient": "Maya Haddad",
  "service": "Cleaning",
  "date": "2027-01-05",
  "time": "10:00",
  "status": "pending"
}
```

- **Status:** `pending`, `confirmed`, or `cancelled`.
- No database. Keep the data in `lib/appointments.ts`. It resets when you restart the app, and that's fine.

---

## Five endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/appointments` | List them all | `200` |
| `POST` | `/api/appointments` | Book a new one | `201` |
| `GET` | `/api/appointments/[id]` | Show one | `200` |
| `PATCH` | `/api/appointments/[id]` | Change the status | `200` |
| `DELETE` | `/api/appointments/[id]` | Remove it | `204` |

### Error codes

- **`400`** — A field is missing
- **`404`** — The ID doesn't exist
- **`409`** — The slot is taken

---

## Work with AI.

Use any AI tool you like. If you can't explain the code, don't submit it.

1. **Plan** — "Here is my brief. Give me a plan. No code yet."
2. **Build** — "Build GET and POST first. Explain what you added."
3. **Break** — "List 5 requests that could break this API."
4. **Explain** — "Quiz me on this code, one question at a time."

---

## Write an `AI-LOG.md`

Include:
- Your 3 best prompts
- One mistake AI made, and how you fixed it
- How your `409` check works, in your own words

---

## You're done when

- [ ] All 5 endpoints work
- [ ] Booking a taken slot returns `409`
- [ ] `npm run build` passes
- [ ] `README` and `AI-LOG` in the repo

**Bonus:** Build an `/appointments` page where Dr. Rana can see every booking.

---

## Submit by Saturday, 2 January 2027

- Email your GitHub link to **contact@techtalkslb.com**
- **Subject:** `Session 10 Assignment, Your Name`
- Stuck? Email us your error. That counts too.

*Source: techtalkslb.com*
