import { MIN_GAP_MINUTES, appointments } from "@/app/lib/appointments";

// Convert a valid YYYY-MM-DD date and HH:MM time into epoch minutes (handles midnight rollover)
function toEpochMinutes(date: string, time: string): number {
  return Date.parse(`${date}T${time}:00Z`) / 60000;
}

// Check whether a date/time conflicts with any active (non-cancelled) appointment.
// Optionally pass excludeId to ignore the appointment currently being updated.
export function hasSlotConflict(
  date: string,
  time: string,
  excludeId?: number
): boolean {
  const requestedMinutes = toEpochMinutes(date, time);
  return appointments.some((existing) => {
    if (excludeId !== undefined && existing.id === excludeId) return false;
    if (existing.status === "cancelled") return false;
    return Math.abs(toEpochMinutes(existing.date, existing.time) - requestedMinutes) < MIN_GAP_MINUTES;
  });
}
