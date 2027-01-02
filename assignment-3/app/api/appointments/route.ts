import {
  ALLOWED_STATUSES,
  Appointment,
  AppointmentStatus,
  MIN_GAP_MINUTES,
  appointments,
  getNextAppointmentId,
} from "@/app/lib/appointments";
import { hasSlotConflict } from "@/app/lib/logic/hasSlotConflict";
import { isPastDate, isPastDateTime, isValidDate } from "@/app/lib/logic/isValidDate";
import { isValidTime } from "@/app/lib/logic/isValidTime";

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

  // Validate date format (YYYY-MM-DD) and reject past dates (Asia/Beirut)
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

  // Validate time format (HH:MM)
  if (!time || typeof time !== "string" || !isValidTime(time.trim())) {
    return Response.json(
      { error: "invalid time (expected HH:MM)" },
      { status: 400 }
    );
  }

  // Default status to "pending" when omitted; otherwise validate against allowed values
  let appointmentStatus: AppointmentStatus = "pending";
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
    appointmentStatus = status as AppointmentStatus;
  }

  const trimmedDate = date.trim();
  const trimmedTime = time.trim();

  // Reject past times on the current day (Asia/Beirut)
  if (isPastDateTime(trimmedDate, trimmedTime)) {
    return Response.json(
      { error: "date and time cannot be in the past" },
      { status: 400 }
    );
  }

  // Check for slot conflicts on the same date (ignore cancelled appointments)
  if (appointmentStatus !== "cancelled" && hasSlotConflict(trimmedDate, trimmedTime)) {
    return Response.json(
      { error: `slot conflicts with an existing appointment (minimum ${MIN_GAP_MINUTES}-minute gap required)` },
      { status: 409 }
    );
  }

  // Generate monotonic numeric ID and save the new appointment
  const newAppointment: Appointment = {
    id: getNextAppointmentId(),
    patient: patient.trim(),
    service: service.trim(),
    date: trimmedDate,
    time: trimmedTime,
    status: appointmentStatus,
  };

  appointments.push(newAppointment);
  return Response.json(newAppointment, { status: 201 });
}
