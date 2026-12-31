// Validate YYYY-MM-DD format, ensure it represents a real calendar date, and reject dates in the past
export function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || !parsed.toISOString().startsWith(date)) {
    return false;
  }
  const today = new Date().toISOString().slice(0, 10);
  return date >= today;
}
