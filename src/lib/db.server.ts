// Server-only Postgres client (DigitalOcean Managed Postgres).
// Import with `await import("@/lib/db.server")` inside server function handlers, never at the
// top of a route or *.functions.ts file, so it stays out of the client bundle.
import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;

export function getDb() {
  if (client) return client;
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL is not set");
  client = postgres(url, {
    // DigitalOcean Managed Postgres requires TLS.
    ssl: "require",
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
  });
  return client;
}
