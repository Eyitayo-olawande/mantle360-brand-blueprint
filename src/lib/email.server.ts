// Server-only email sending through Resend's HTTPS API.
// The Droplet blocks outbound SMTP (ports 25, 465 and 587), so email has to go through an HTTPS API.
// To use another provider, replace the body of sendEmail; callers only see OutgoingEmail and SendResult.
// Import with `await import(...)` inside server function handlers so it stays out of the client bundle.

export type OutgoingEmail = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  /** Prevents a duplicate if the same send is retried within 24 hours. */
  idempotencyKey?: string;
};

export type SendResult = { ok: true; id: string | null } | { ok: false; error: string };

type Env = Record<string, string | undefined>;

export const DEFAULT_FROM = "Mantle360 <demo@mail.mantle360.com>";

export async function sendEmail(
  message: OutgoingEmail,
  options: { env?: Env; fetchImpl?: typeof fetch } = {},
): Promise<SendResult> {
  const env = options.env ?? (typeof process !== "undefined" ? process.env : {});
  const apiKey = env["RESEND_API_KEY"];
  if (!apiKey) return { ok: false, error: "Email is not configured (RESEND_API_KEY is not set)" };

  const doFetch = options.fetchImpl ?? fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await doFetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "mantle360-website",
        ...(message.idempotencyKey ? { "Idempotency-Key": message.idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: env["EMAIL_FROM"] || DEFAULT_FROM,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const detail = (await response.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 200);
      return { ok: false, error: `Email provider returned ${response.status}${detail ? `: ${detail}` : ""}` };
    }
    const body = (await response.json().catch(() => null)) as { id?: string } | null;
    return { ok: true, id: body?.id ?? null };
  } catch (error) {
    return { ok: false, error: `Email request failed: ${error instanceof Error ? error.message : String(error)}` };
  } finally {
    clearTimeout(timer);
  }
}
