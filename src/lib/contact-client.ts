const CLIENT_COOLDOWN_MS = 60_000;
const STORAGE_KEY = "contact_last_submit";

export function canSubmitFromClient():
  { allowed: true } | { allowed: false; waitSeconds: number } {
  if (typeof window === "undefined") return { allowed: true };

  let last: string | null;
  try {
    last = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Server-side rate limiting remains authoritative when storage is blocked.
    return { allowed: true };
  }
  if (!last) return { allowed: true };

  const elapsed = Date.now() - Number(last);
  if (!Number.isFinite(elapsed) || elapsed < 0) return { allowed: true };
  if (elapsed >= CLIENT_COOLDOWN_MS) return { allowed: true };

  return {
    allowed: false,
    waitSeconds: Math.ceil((CLIENT_COOLDOWN_MS - elapsed) / 1000),
  };
}

export function markClientSubmit(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // A successful send must stay successful even if browser storage is disabled.
  }
}
