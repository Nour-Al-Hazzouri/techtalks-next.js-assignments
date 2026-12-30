// Convert "HH:MM" into total minutes since midnight for gap comparison
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
