import { createFileRoute } from "@tanstack/react-router";
import { parseAnalyticsEvent } from "@/lib/analytics-event";
import { clientKey, createRateLimiter } from "@/lib/rate-limit";

// Accepts a few hundred events per connection every ten minutes, which is far above real use.
const limiter = createRateLimiter({ limit: 300, windowMs: 10 * 60 * 1000 });

export const Route = createFileRoute("/api/event")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const noContent = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
        // Respect Do Not Track and Global Privacy Control even if a client sends the event anyway.
        if (request.headers.get("dnt") === "1" || request.headers.get("sec-gpc") === "1") return noContent();
        if (!limiter(clientKey(request.headers)).allowed) return new Response(null, { status: 429 });

        const parsed = parseAnalyticsEvent((await request.text()).slice(0, 4096));
        if (!parsed) return new Response(null, { status: 400 });

        // One JSON line per event on stdout (systemd journal). No IP address, user agent or identifier.
        console.info(JSON.stringify({ type: "analytics", t: new Date().toISOString(), ...parsed }));
        return noContent();
      },
    },
  },
});
