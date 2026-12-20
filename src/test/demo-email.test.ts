import { describe, expect, it, vi } from "vitest";

import { buildAcknowledgement, buildTeamNotification, escapeHtml, singleLine } from "@/lib/demo-emails";
import type { DemoRequestInput } from "@/lib/demo-schema";
import { notifyDemoRequest } from "@/lib/demo-notify.server";
import { sendEmail, type OutgoingEmail, type SendResult } from "@/lib/email.server";

const request: DemoRequestInput = {
  fullName: "Ada <b>Obi</b> Lovelace",
  workEmail: "ada@example.org",
  organization: "Analytical <script>alert(1)</script> Ltd",
  jobTitle: "Head of Learning",
  industry: "Education",
  country: "Nigeria",
  goals: ["Employee onboarding", "Preserve institutional knowledge"],
  message: "Line one\nLine two",
  consent: true,
  source: "/demo",
  elapsedMs: 9000,
};
const meta = { id: "11111111-2222-3333-4444-555555555555", submittedAt: new Date("2026-12-19T10:00:00Z") };

describe("email templates", () => {
  it("escapes visitor-supplied text in HTML", () => {
    expect(escapeHtml(`<a href="x">&'`)).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&#39;");
    const { html } = buildTeamNotification(request, meta);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("keeps the subject on one line so headers cannot be injected", () => {
    expect(singleLine("a\r\nBcc: evil@example.org")).toBe("a Bcc: evil@example.org");
    const { subject } = buildTeamNotification({ ...request, organization: "Org\r\nBcc: x@y.z" }, meta);
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("includes every field in the team notification", () => {
    const { text, subject } = buildTeamNotification(request, meta);
    for (const expected of ["ada@example.org", "Head of Learning", "Education", "Nigeria", "Employee onboarding", "Line one\nLine two", "/demo", meta.id]) {
      expect(text).toContain(expected);
    }
    expect(subject).toContain("New demo request");
  });

  it("limits the automatic reply to fixed wording and values from fixed lists", () => {
    const { text, html, subject } = buildAcknowledgement(request, { siteUrl: "https://mantle360.com", contactEmail: "demo@mantle360.com" });
    expect(subject).toBe("We received your Mantle360 demonstration request");
    expect(text).toContain("Hello Ada,");
    // Free-text fields must not be echoed to the address a visitor typed.
    for (const secret of ["Analytical", "Head of Learning", "Line one"]) {
      expect(text).not.toContain(secret);
      expect(html).not.toContain(secret);
    }
    expect(text).toContain("https://mantle360.com/privacy");
    expect(text).not.toContain("\u2014");
    // The logo is a hosted PNG with alt text, so the message still reads when images are blocked.
    expect(html).toContain('src="https://mantle360.com/images/brand/logo-email.png"');
    expect(html).toContain('alt="Mantle360"');
  });
});

describe("sendEmail", () => {
  const message = { to: "a@example.org", subject: "Hi", text: "t", html: "<p>t</p>", replyTo: "demo@mantle360.com", idempotencyKey: "k1" };

  it("reports when email is not configured, without calling the network", async () => {
    const fetchImpl = vi.fn();
    const result = await sendEmail(message, { env: {}, fetchImpl: fetchImpl as unknown as typeof fetch });
    expect(result).toEqual({ ok: false, error: expect.stringContaining("not configured") });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("posts the expected request to the provider", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ id: "abc" }), { status: 200 }));
    const result = await sendEmail(message, { env: { RESEND_API_KEY: "re_test" }, fetchImpl: fetchImpl as unknown as typeof fetch });
    expect(result).toEqual({ ok: true, id: "abc" });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    const headers = init.headers as Record<string, string>;
    expect(headers["Authorization"]).toBe("Bearer re_test");
    expect(headers["Idempotency-Key"]).toBe("k1");
    const body = JSON.parse(String(init.body));
    expect(body).toMatchObject({ from: "Mantle360 <demo@mail.mantle360.com>", to: ["a@example.org"], subject: "Hi", reply_to: "demo@mantle360.com" });
  });

  it("returns an error, not an exception, when the provider rejects or the network fails", async () => {
    const rejected = vi.fn(async () => new Response("domain not verified", { status: 403 }));
    const r1 = await sendEmail(message, { env: { RESEND_API_KEY: "k" }, fetchImpl: rejected as unknown as typeof fetch });
    expect(r1).toEqual({ ok: false, error: expect.stringContaining("403") });
    const broken = vi.fn(async () => { throw new Error("socket hang up"); });
    const r2 = await sendEmail(message, { env: { RESEND_API_KEY: "k" }, fetchImpl: broken as unknown as typeof fetch });
    expect(r2).toEqual({ ok: false, error: expect.stringContaining("socket hang up") });
  });

  it("never puts the API key in an error message", async () => {
    const rejected = vi.fn(async () => new Response("bad", { status: 401 }));
    const r = await sendEmail(message, { env: { RESEND_API_KEY: "re_secret_value" }, fetchImpl: rejected as unknown as typeof fetch });
    expect(JSON.stringify(r)).not.toContain("re_secret_value");
  });
});

describe("notifyDemoRequest", () => {
  const fakeSql = () => {
    const calls: unknown[][] = [];
    const tag = (async (...args: unknown[]) => { calls.push(args); return []; }) as unknown;
    return { tag: tag as Parameters<typeof notifyDemoRequest>[0], calls };
  };

  it("sends both emails, records success and sets reply-to addresses", async () => {
    const sql = fakeSql();
    const send = vi.fn(async (_message: OutgoingEmail): Promise<SendResult> => ({ ok: true, id: "x" }));
    await notifyDemoRequest(sql.tag, request, meta.id, { send });
    expect(send).toHaveBeenCalledTimes(2);
    const sent = send.mock.calls.map((c) => c[0]);
    const team = sent.find((m) => m.to === "demo@mantle360.com");
    const ack = sent.find((m) => m.to === "ada@example.org");
    expect(team?.replyTo).toBe("ada@example.org");
    expect(ack?.replyTo).toBe("demo@mantle360.com");
    expect(team?.idempotencyKey).toBe(`demo-${meta.id}-team`);
    expect(ack?.idempotencyKey).toBe(`demo-${meta.id}-ack`);
    expect(sql.calls).toHaveLength(1);
  });

  it("does not throw when emails fail, and still records the outcome", async () => {
    const sql = fakeSql();
    const send = vi.fn(async (_message: OutgoingEmail): Promise<SendResult> => ({ ok: false, error: "not configured" }));
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(notifyDemoRequest(sql.tag, request, meta.id, { send })).resolves.toBeDefined();
    expect(sql.calls).toHaveLength(1);
    quiet.mockRestore();
  });

  it("does not throw when recording the status fails", async () => {
    const failing = (async () => { throw new Error("db down"); }) as unknown as Parameters<typeof notifyDemoRequest>[0];
    const send = vi.fn(async (_message: OutgoingEmail): Promise<SendResult> => ({ ok: true, id: "x" }));
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(notifyDemoRequest(failing, request, meta.id, { send })).resolves.toBeDefined();
    quiet.mockRestore();
  });
});
