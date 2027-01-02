// Allowed appointment statuses
export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export const ALLOWED_STATUSES: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "cancelled",
];

// Shape of a single appointment record
export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:MM (24-hour)
  status: AppointmentStatus;
};

// Minimum spacing in minutes between active appointments on the same date
export const MIN_GAP_MINUTES = 30;

// In-memory appointment storage (resets when the server restarts)
export const appointments: Appointment[] = [
  {
    id: 1,
    patient: "Maya Haddad",
    service: "Cleaning",
    date: "2027-01-05",
    time: "10:00",
    status: "pending",
  },
];

// Monotonic ID counter so deleted IDs are never reused
let nextAppointmentId = Math.max(0, ...appointments.map((a) => a.id)) + 1;

export function getNextAppointmentId(): number {
  return nextAppointmentId++;
}
