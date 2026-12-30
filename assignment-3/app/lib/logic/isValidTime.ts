// Validate 24-hour HH:MM format (00:00 to 23:59)
export function isValidTime(time: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}
