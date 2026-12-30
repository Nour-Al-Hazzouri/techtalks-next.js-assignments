# Thunder Client Mock Data — Clinic Booking API

Base URL: `http://localhost:3000`

> In VS Code Markdown Preview, hover any code block and click the copy icon to paste directly into Thunder Client (**Body → JSON**).

---

## `GET /api/appointments`

No body required.
- Expected: **`200 OK`** — returns the array of appointments (starts with `id: 1`, Maya Haddad on `2027-01-05` at `10:00`).

---

## `POST /api/appointments`

### 1. Valid booking (omits `status` → defaults to `"pending"`) — `201 Created`

```json
{
  "patient": "Karim Nassar",
  "service": "Checkup",
  "date": "2027-01-05",
  "time": "11:00"
}
```

### 2. Valid booking (exact 30-min boundary after `10:00`) — `201 Created`

```json
{
  "patient": "Lina Mansour",
  "service": "Whitening",
  "date": "2027-01-05",
  "time": "10:30",
  "status": "confirmed"
}
```

### 3. Valid booking (same time, different date) — `201 Created`

```json
{
  "patient": "Tarek Khoury",
  "service": "Cleaning",
  "date": "2027-01-06",
  "time": "10:00"
}
```

### 4. Conflict (same date & exact same time as `id: 1`) — `409 Conflict`

```json
{
  "patient": "Rami Farah",
  "service": "Extraction",
  "date": "2027-01-05",
  "time": "10:00"
}
```

### 5. Conflict (within 30-min gap: `10:15` vs `10:00`) — `409 Conflict`

```json
{
  "patient": "Nadia Saliba",
  "service": "Consultation",
  "date": "2027-01-05",
  "time": "10:15"
}
```

### 6. Conflict (within 30-min gap before: `09:45` vs `10:00`) — `409 Conflict`

```json
{
  "patient": "Omar Zein",
  "service": "Filling",
  "date": "2027-01-05",
  "time": "09:45"
}
```

### 7. Missing required field (`service` missing) — `400 Bad Request`

```json
{
  "patient": "Sara Abi Aad",
  "date": "2027-01-07",
  "time": "14:00"
}
```

### 8. Empty `patient` string — `400 Bad Request`

```json
{
  "patient": "   ",
  "service": "Cleaning",
  "date": "2027-01-07",
  "time": "14:00"
}
```

### 9. Invalid date format (not `YYYY-MM-DD`) — `400 Bad Request`

```json
{
  "patient": "Sara Abi Aad",
  "service": "Cleaning",
  "date": "05-01-2027",
  "time": "14:00"
}
```

### 10. Invalid calendar date (Feb 30) — `400 Bad Request`

```json
{
  "patient": "Sara Abi Aad",
  "service": "Cleaning",
  "date": "2027-02-30",
  "time": "14:00"
}
```

### 11. Invalid time format (`25:99`) — `400 Bad Request`

```json
{
  "patient": "Sara Abi Aad",
  "service": "Cleaning",
  "date": "2027-01-07",
  "time": "25:99"
}
```

### 12. Invalid `status` value — `400 Bad Request`

```json
{
  "patient": "Sara Abi Aad",
  "service": "Cleaning",
  "date": "2027-01-07",
  "time": "14:00",
  "status": "approved"
}
```

### 13. Re-book a cancelled slot (after `PATCH`ing `id: 1` to `"cancelled"`) — `201 Created`

```json
{
  "patient": "Jad Harb",
  "service": "Cleaning",
  "date": "2027-01-05",
  "time": "10:00"
}
```

---

## `GET /api/appointments/[id]`

No body required.
- `/api/appointments/1` → **`200 OK`**
- `/api/appointments/999` → **`404 Not Found`**
- `/api/appointments/abc` → **`400 Bad Request`** or **`404 Not Found`**

---

## `PATCH /api/appointments/[id]`

### 1. Confirm appointment (`PATCH /api/appointments/1`) — `200 OK`

```json
{
  "status": "confirmed"
}
```

### 2. Cancel appointment (`PATCH /api/appointments/1`) — `200 OK`

```json
{
  "status": "cancelled"
}
```

### 3. Set back to pending (`PATCH /api/appointments/1`) — `200 OK`

```json
{
  "status": "pending"
}
```

### 4. Invalid status (`PATCH /api/appointments/1`) — `400 Bad Request`

```json
{
  "status": "done"
}
```

### 5. Non-existent ID (`PATCH /api/appointments/999`) — `404 Not Found`

```json
{
  "status": "confirmed"
}
```

---

## `DELETE /api/appointments/[id]`

No body required.
- `/api/appointments/1` → **`204 No Content`**
- `/api/appointments/999` → **`404 Not Found`**
