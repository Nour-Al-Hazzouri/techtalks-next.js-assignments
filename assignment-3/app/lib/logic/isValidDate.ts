import { toMinutes } from "@/app/lib/logic/toMinutes";

// Validate YYYY-MM-DD format and ensure it represents a real calendar date
export function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
}

// Get current date (YYYY-MM-DD) and time (HH:MM) in Asia/Beirut
function getBeirutNow(): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Beirut",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
  };
}

// Check if a valid YYYY-MM-DD date is before today in Asia/Beirut
export function isPastDate(date: string): boolean {
  return date < getBeirutNow().date;
}

// Check if a valid YYYY-MM-DD date + HH:MM time is in the past (or now) in Asia/Beirut
export function isPastDateTime(date: string, time: string): boolean {
  const now = getBeirutNow();
  if (date < now.date) return true;
  if (date === now.date && toMinutes(time) <= toMinutes(now.time)) return true;
  return false;
}
