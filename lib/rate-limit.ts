const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_KEYS = 5000;

const requests = new Map<string, number[]>();

/**
 * Counts requests in memory. On serverless hosting each instance counts on its own,
 * so this slows abuse down but is not a hard guarantee.
 */
export function isRateLimited(key: string, now = Date.now()) {
  const recent = (requests.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return true;
  if (requests.size >= MAX_KEYS) requests.clear();
  requests.set(key, [...recent, now]);
  return false;
}
