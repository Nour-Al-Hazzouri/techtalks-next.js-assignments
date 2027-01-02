// Parse numeric ID from URL params; return null if not a strict positive integer
export function parseId(rawId: string): number | null {
  if (!/^[1-9]\d*$/.test(rawId)) return null;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id)) return null;
  return id;
}
