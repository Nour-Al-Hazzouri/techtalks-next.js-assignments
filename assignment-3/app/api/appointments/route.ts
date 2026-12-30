import {
  Appointment,
  AppointmentStatus,
  MIN_GAP_MINUTES,
  appointments,
} from "@/app/lib/appointments";

// Convert "HH:MM" into total minutes since midnight for gap comparison
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// Validate YYYY-MM-DD format and ensure it represents a real calendar date
function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

// Validate 24-hour HH:MM format (00:00 to 23:59)
function isValidTime(time: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

// 1. Get the appointments list
export async function GET() {
  return Response.json(appointments);
}

// 2. Receive the request, validate fields, check for conflicts, and create an appointment
export async function POST(request: Request) {
  // Parse JSON body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "invalid json format" },
      { status: 400 }
    );
  }

  // Ensure body is a plain object
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json(
      { error: "invalid json format" },
      { status: 400 }
    );
  }

  const { patient, service, date, time, status } = body as {
    patient?: unknown;
    service?: unknown;
    date?: unknown;
    time?: unknown;
    status?: unknown;
  };

  // Validate required string fields
  if (!patient || typeof patient !== "string" || patient.trim().length === 0) {
    return Response.json(
      { error: "invalid patient" },
      { status: 400 }
    );
  }

  if (!service || typeof service !== "string" || service.trim().length === 0) {
    return Response.json(
      { error: "invalid service" },
      { status: 400 }
    );
  }

  // Validate date format (YYYY-MM-DD)
  if (!date || typeof date !== "string" || !isValidDate(date.trim())) {
    return Response.json(
      { error: "invalid date (expected YYYY-MM-DD)" },
      { status: 400 }
    );
  }

  // Validate time format (HH:MM)
  if (!time || typeof time !== "string" || !isValidTime(time.trim())) {
    return Response.json(
      { error: "invalid time (expected HH:MM)" },
      { status: 400 }
    );
  }

  // Default status to "pending" when omitted; otherwise validate against allowed values
  const allowedStatuses: AppointmentStatus[] = [
    "pending",
    "confirmed",
    "cancelled",
  ];
  let appointmentStatus: AppointmentStatus = "pending";
  if (status !== undefined) {
    if (
      typeof status !== "string" ||
      !allowedStatuses.includes(status as AppointmentStatus)
    ) {
      return Response.json(
        { error: "invalid status (expected pending, confirmed, or cancelled)" },
        { status: 400 }
      );
    }
    appointmentStatus = status as AppointmentStatus;
  }

  const trimmedDate = date.trim();
  const trimmedTime = time.trim();
  const requestedMinutes = toMinutes(trimmedTime);

  // Check for slot conflicts on the same date (ignore cancelled appointments)
  const hasConflict = appointments.some((existing) => {
    if (existing.status === "cancelled") return false;
    if (existing.date !== trimmedDate) return false;
    const existingMinutes = toMinutes(existing.time);
    return Math.abs(existingMinutes - requestedMinutes) < MIN_GAP_MINUTES;
  });

  if (hasConflict) {
    return Response.json(
      { error: `slot conflicts with an existing appointment (minimum ${MIN_GAP_MINUTES}-minute gap required)` },
      { status: 409 }
    );
  }

  // Generate sequential numeric ID and save the new appointment
  const nextId = Math.max(0, ...appointments.map((a) => a.id)) + 1;
  const newAppointment: Appointment = {
    id: nextId,
    patient: patient.trim(),
    service: service.trim(),
    date: trimmedDate,
    time: trimmedTime,
    status: appointmentStatus,
  };

  appointments.push(newAppointment);
  return Response.json(newAppointment, { status: 201 });
}
