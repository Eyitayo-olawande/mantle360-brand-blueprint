// Server-only Postgres client.
// Import with `await import("@/lib/db.server")` inside server function handlers, never at the
// top of a route or *.functions.ts file, so it stays out of the client bundle.
import postgres from "postgres";
import { sslFor } from "./db-ssl";

let client: ReturnType<typeof postgres> | undefined;

export function getDb() {
  if (client) return client;
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL is not set");
  client = postgres(url, {
    ssl: sslFor(url),
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
  });
  return client;
}
