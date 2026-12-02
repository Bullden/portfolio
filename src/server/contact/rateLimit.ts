// Simple limiter in memory: max N requests per ip in a time window.
// Resets when the server restarts, fine for a portfolio

interface Counter {
  count: number;
  resetAt: number;
}

export function createRateLimiter(limit: number, periodMs: number) {
  const counters = new Map<string, Counter>();

  return function isAllowed(key: string, now = Date.now()) {
    const counter = counters.get(key);

    if (!counter || counter.resetAt <= now) {
      counters.set(key, { count: 1, resetAt: now + periodMs });
      return true;
    }

    if (counter.count >= limit) return false;

    counter.count++;
    return true;
  };
}
