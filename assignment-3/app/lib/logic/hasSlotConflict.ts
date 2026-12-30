import { MIN_GAP_MINUTES, appointments } from "@/app/lib/appointments";
import { toMinutes } from "@/app/lib/logic/toMinutes";

// Check whether a date/time conflicts with any active (non-cancelled) appointment.
// Optionally pass excludeId to ignore the appointment currently being updated.
export function hasSlotConflict(
  date: string,
  time: string,
  excludeId?: number
): boolean {
  const requestedMinutes = toMinutes(time);
  return appointments.some((existing) => {
    if (excludeId !== undefined && existing.id === excludeId) return false;
    if (existing.status === "cancelled") return false;
    if (existing.date !== date) return false;
    return Math.abs(toMinutes(existing.time) - requestedMinutes) < MIN_GAP_MINUTES;
  });
}
