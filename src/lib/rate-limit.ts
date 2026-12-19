// Small in-memory sliding-window rate limiter, used for the demo request form.
// State lives in one server process: with several instances each keeps its own counts, so the
// effective limit is per instance. That is fine for a single App Platform container.

export type RateLimiter = (key: string, now?: number) => { allowed: boolean; retryAfterSeconds: number };

export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }): RateLimiter {
  const hits = new Map<string, number[]>();

  return (key, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(((recent[0] ?? now) + windowMs - now) / 1000)) };
    }
    recent.push(now);
    hits.delete(key); // re-insert so the Map keeps least recently used keys first
    hits.set(key, recent);
    if (hits.size > maxKeys) {
      const oldest = hits.keys().next().value;
      if (oldest !== undefined) hits.delete(oldest);
    }
    return { allowed: true, retryAfterSeconds: 0 };
  };
}

/** Best-effort client address from proxy headers. Platform-set headers come before the spoofable first X-Forwarded-For entry. */
export function clientKey(headers: { get(name: string): string | null }): string {
  const direct = headers.get("do-connecting-ip") ?? headers.get("cf-connecting-ip");
  if (direct) return direct.trim();
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return (forwarded.split(",")[0] ?? "").trim() || "unknown";
  return "unknown";
}
