// One-day public gift reveal: 16 December 2026 in Africa/Lagos (WAT, UTC+1).
// It switches off automatically at midnight, without a deployment or timer job.
export const ANNIVERSARY_START = Date.parse("2026-12-16T00:00:00+01:00");
export const ANNIVERSARY_END = Date.parse("2026-12-17T00:00:00+01:00");
export const ANNIVERSARY_SESSION_KEY = "ayomide-anniversary-2026-12-16";
export function isAnniversaryWindow(now: number) {
  return now >= ANNIVERSARY_START && now < ANNIVERSARY_END;
}
