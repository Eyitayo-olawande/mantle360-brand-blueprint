// Security response headers, applied to every response by the request middleware in src/start.ts.
//
// Not included on purpose:
// - Content-Security-Policy: TanStack Start injects inline hydration scripts, so a safe policy needs
//   per-request nonces. A wrong policy blanks the site, so add it as its own tested change.
// - includeSubDomains / preload on HSTS: other subdomains of mantle360.com (mail, cPanel) may not
//   serve HTTPS, and preloading cannot be undone quickly.

type Env = Record<string, string | undefined>;

export function securityHeaders(env: Env = typeof process !== "undefined" ? process.env : {}): Record<string, string> {
  const headers: Record<string, string> = {
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  };
  // Opt-in, because Lovable's editor preview embeds the site in an iframe. Set FRAME_PROTECTION=on
  // on the production host so other sites cannot frame the website (clickjacking).
  if (env["FRAME_PROTECTION"] === "on") {
    headers["X-Frame-Options"] = "DENY";
    headers["Content-Security-Policy"] = "frame-ancestors 'none'";
  }
  return headers;
}

export function withSecurityHeaders(response: Response, env?: Env): Response {
  const extra = securityHeaders(env);
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(extra)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
