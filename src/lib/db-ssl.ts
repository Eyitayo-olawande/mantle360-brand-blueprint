/** TLS is required for remote databases (managed Postgres) and skipped for a database on the same machine. */
export function sslFor(databaseUrl: string): "require" | false {
  try {
    const host = new URL(databaseUrl).hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host === "::1" ? false : "require";
  } catch {
    return "require";
  }
}
