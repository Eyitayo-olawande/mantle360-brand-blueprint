import { describe, expect, it } from "vitest";

import { clientKey, createRateLimiter } from "@/lib/rate-limit";
import { securityHeaders, withSecurityHeaders } from "@/lib/security-headers";

describe("rate limiter", () => {
  it("allows up to the limit, then blocks with a retry time", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter("a", 0).allowed).toBe(true);
    expect(limiter("a", 100).allowed).toBe(true);
    const blocked = limiter("a", 200);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it("tracks keys separately and frees capacity after the window", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter("a", 0).allowed).toBe(true);
    expect(limiter("b", 0).allowed).toBe(true);
    expect(limiter("a", 500).allowed).toBe(false);
    expect(limiter("a", 1001).allowed).toBe(true);
  });

  it("bounds memory by evicting the oldest key", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 10_000, maxKeys: 2 });
    limiter("a", 0);
    limiter("b", 0);
    limiter("c", 0); // evicts "a"
    expect(limiter("a", 1).allowed).toBe(true);
  });

  it("prefers platform-set client IP headers over X-Forwarded-For", () => {
    const h = (o: Record<string, string>) => ({ get: (n: string) => o[n] ?? null });
    expect(clientKey(h({ "do-connecting-ip": "1.1.1.1", "x-forwarded-for": "9.9.9.9" }))).toBe("1.1.1.1");
    expect(clientKey(h({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2");
    expect(clientKey(h({}))).toBe("unknown");
  });
});

describe("security headers", () => {
  it("always sets the baseline headers", () => {
    const headers = securityHeaders({});
    expect(headers["Strict-Transport-Security"]).toBe("max-age=31536000");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
  });

  it("only blocks framing when FRAME_PROTECTION=on", () => {
    expect(securityHeaders({})["X-Frame-Options"]).toBeUndefined();
    const on = securityHeaders({ FRAME_PROTECTION: "on" });
    expect(on["X-Frame-Options"]).toBe("DENY");
    expect(on["Content-Security-Policy"]).toBe("frame-ancestors 'none'");
  });

  it("keeps status, body and existing headers when adding headers", async () => {
    const res = withSecurityHeaders(new Response("hello", { status: 404, headers: { "x-keep": "yes" } }), {});
    expect(res.status).toBe(404);
    expect(res.headers.get("x-keep")).toBe("yes");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.text()).toBe("hello");
  });
});
