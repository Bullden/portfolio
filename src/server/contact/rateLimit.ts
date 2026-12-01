// Simple limiter in memory: max N requests per ip in a time window.
// Resets when the server restarts, fine for a portfolio

interface Bucket {
  count: number;
  resetAt: number;
}

export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>();

  return function isAllowed(key: string, now = Date.now()) {
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (bucket.count >= limit) return false;

    bucket.count++;
    return true;
  };
}
