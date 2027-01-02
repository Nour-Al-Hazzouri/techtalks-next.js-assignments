import {
  ALLOWED_STATUSES,
  Appointment,
  AppointmentStatus,
  MIN_GAP_MINUTES,
  appointments,
} from "@/app/lib/appointments";
import { hasSlotConflict } from "@/app/lib/logic/hasSlotConflict";
import { isPastDate, isPastDateTime, isValidDate } from "@/app/lib/logic/isValidDate";
import { isValidTime } from "@/app/lib/logic/isValidTime";
import { parseId } from "@/app/lib/logic/parseId";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// 1. GET /api/appointments/[id] — return a single appointment by ID
export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);

  if (id === null) {
    return Response.json({ error: "invalid appointment id" }, { status: 400 });
  }

  const appointment = appointments.find((a) => a.id === id);
  if (!appointment) {
    return Response.json({ error: "appointment not found" }, { status: 404 });
  }

  return Response.json(appointment);
}

// 2. PATCH /api/appointments/[id] — partially update only the provided fields
export async function PATCH(request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);

  if (id === null) {
    return Response.json({ error: "invalid appointment id" }, { status: 400 });
  }

  const appointment = appointments.find((a) => a.id === id);
  if (!appointment) {
    return Response.json({ error: "appointment not found" }, { status: 404 });
  }

  // Parse JSON body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json format" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ error: "invalid json format" }, { status: 400 });
  }

  const { patient, service, date, time, status } = body as {
    patient?: unknown;
    service?: unknown;
    date?: unknown;
    time?: unknown;
    status?: unknown;
  };

  // Validate only the fields included in the request body
  let nextPatient = appointment.patient;
  if (patient !== undefined) {
    if (typeof patient !== "string" || patient.trim().length === 0) {
      return Response.json({ error: "invalid patient" }, { status: 400 });
    }
    nextPatient = patient.trim();
  }

  let nextService = appointment.service;
  if (service !== undefined) {
    if (typeof service !== "string" || service.trim().length === 0) {
      return Response.json({ error: "invalid service" }, { status: 400 });
    }
    nextService = service.trim();
  }

  let nextDate = appointment.date;
  if (date !== undefined) {
    if (typeof date !== "string" || !isValidDate(date.trim())) {
      return Response.json(
        { error: "invalid date (expected YYYY-MM-DD)" },
        { status: 400 }
      );
    }
    if (isPastDate(date.trim())) {
      return Response.json(
        { error: "date cannot be in the past" },
        { status: 400 }
      );
    }
    nextDate = date.trim();
  }

  let nextTime = appointment.time;
  if (time !== undefined) {
    if (typeof time !== "string" || !isValidTime(time.trim())) {
      return Response.json(
        { error: "invalid time (expected HH:MM)" },
        { status: 400 }
      );
    }
    nextTime = time.trim();
  }

  let nextStatus = appointment.status;
  if (status !== undefined) {
    if (
      typeof status !== "string" ||
      !ALLOWED_STATUSES.includes(status as AppointmentStatus)
    ) {
      return Response.json(
        { error: "invalid status (expected pending, confirmed, or cancelled)" },
        { status: 400 }
      );
    }
    nextStatus = status as AppointmentStatus;
  }

  // Reject moving an active appointment into a past date/time (Asia/Beirut)
  if (
    (date !== undefined || time !== undefined) &&
    nextStatus !== "cancelled" &&
    isPastDateTime(nextDate, nextTime)
  ) {
    return Response.json(
      { error: "date and time cannot be in the past" },
      { status: 400 }
    );
  }

  // If the updated appointment is active, ensure its slot doesn't conflict with another
  if (
    nextStatus !== "cancelled" &&
    hasSlotConflict(nextDate, nextTime, id)
  ) {
    return Response.json(
      {
        error: `slot conflicts with an existing appointment (minimum ${MIN_GAP_MINUTES}-minute gap required)`,
      },
      { status: 409 }
    );
  }

  // Apply updates in place
  appointment.patient = nextPatient;
  appointment.service = nextService;
  appointment.date = nextDate;
  appointment.time = nextTime;
  appointment.status = nextStatus;

  return Response.json(appointment);
}

// 3. PUT /api/appointments/[id] — replace the entire appointment object
export async function PUT(request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);

  if (id === null) {
    return Response.json({ error: "invalid appointment id" }, { status: 400 });
  }

  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) {
    return Response.json({ error: "appointment not found" }, { status: 404 });
  }

  // Parse JSON body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json format" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ error: "invalid json format" }, { status: 400 });
  }

  const { patient, service, date, time, status } = body as {
    patient?: unknown;
    service?: unknown;
    date?: unknown;
    time?: unknown;
    status?: unknown;
  };

  // Validate all required fields for full replacement
  if (!patient || typeof patient !== "string" || patient.trim().length === 0) {
    return Response.json({ error: "invalid patient" }, { status: 400 });
  }

  if (!service || typeof service !== "string" || service.trim().length === 0) {
    return Response.json({ error: "invalid service" }, { status: 400 });
  }

  if (!date || typeof date !== "string" || !isValidDate(date.trim())) {
    return Response.json(
      { error: "invalid date (expected YYYY-MM-DD)" },
      { status: 400 }
    );
  }
  if (isPastDate(date.trim())) {
    return Response.json(
      { error: "date cannot be in the past" },
      { status: 400 }
    );
  }

  if (!time || typeof time !== "string" || !isValidTime(time.trim())) {
    return Response.json(
      { error: "invalid time (expected HH:MM)" },
      { status: 400 }
    );
  }

  if (
    !status ||
    typeof status !== "string" ||
    !ALLOWED_STATUSES.includes(status as AppointmentStatus)
  ) {
    return Response.json(
      { error: "invalid status (expected pending, confirmed, or cancelled)" },
      { status: 400 }
    );
  }

  const trimmedDate = date.trim();
  const trimmedTime = time.trim();
  const nextStatus = status as AppointmentStatus;

  // Reject past times on the current day for active appointments (Asia/Beirut)
  if (nextStatus !== "cancelled" && isPastDateTime(trimmedDate, trimmedTime)) {
    return Response.json(
      { error: "date and time cannot be in the past" },
      { status: 400 }
    );
  }

  // Check for conflicts against other active appointments
  if (
    nextStatus !== "cancelled" &&
    hasSlotConflict(trimmedDate, trimmedTime, id)
  ) {
    return Response.json(
      {
        error: `slot conflicts with an existing appointment (minimum ${MIN_GAP_MINUTES}-minute gap required)`,
      },
      { status: 409 }
    );
  }

  const replaced: Appointment = {
    id,
    patient: patient.trim(),
    service: service.trim(),
    date: trimmedDate,
    time: trimmedTime,
    status: nextStatus,
  };

  appointments[index] = replaced;
  return Response.json(replaced);
}

// 4. DELETE /api/appointments/[id] — remove the appointment using splice
export async function DELETE(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = parseId(rawId);

  if (id === null) {
    return Response.json({ error: "invalid appointment id" }, { status: 400 });
  }

  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) {
    return Response.json({ error: "appointment not found" }, { status: 404 });
  }

  appointments.splice(index, 1);
  return new Response(null, { status: 204 });
}
