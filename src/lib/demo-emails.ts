// Pure builders for the two emails sent after a demonstration request. No network or database access,
// so they are easy to test. House rules for copy: US English, no em dashes.
import type { DemoRequestInput } from "./demo-schema";

export type BuiltEmail = { subject: string; text: string; html: string };

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] ?? c));
}

/** Header values must be one line: a line break in a subject could inject extra headers. */
export function singleLine(value: string, max = 150): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}

const firstName = (fullName: string) => singleLine(fullName.split(/\s+/)[0] ?? "", 60) || "there";

export function buildTeamNotification(
  data: DemoRequestInput,
  meta: { id: string; submittedAt: Date },
): BuiltEmail {
  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Work email", data.workEmail],
    ["Organization", data.organization],
    ["Job title", data.jobTitle],
    ["Industry", data.industry],
    ["Country", data.country],
    ["Wants to improve", data.goals.join(", ")],
    ["Message", data.message?.trim() || "(none)"],
    ["Source page", data.source || "(not recorded)"],
    ["Submitted", meta.submittedAt.toISOString()],
    ["Request ID", meta.id],
  ];
  const text = [
    "A new demonstration request was submitted on the Mantle360 website.",
    "Reply to this email to answer the requester directly.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");
  const html = `<p>A new demonstration request was submitted on the Mantle360 website. Reply to this email to answer the requester directly.</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([label, value]) => `<tr><td style="color:#555;vertical-align:top"><strong>${escapeHtml(label)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("\n")}
</table>`;
  return { subject: singleLine(`New demo request: ${data.organization} (${data.fullName})`), text, html };
}

/**
 * Automatic reply to the person who submitted the form. It goes to an address a visitor typed, so it
 * contains only fixed wording, their first name and values chosen from fixed lists, never free text.
 */
export function buildAcknowledgement(
  data: DemoRequestInput,
  meta: { siteUrl: string; contactEmail: string },
): BuiltEmail {
  const name = firstName(data.fullName);
  const goals = data.goals.join(", ");
  const privacyUrl = `${meta.siteUrl}/privacy`;
  const text = [
    `Hello ${name},`,
    "",
    "Thank you for requesting a Mantle360 demonstration. We have received your request, and a member of our team will contact you at this email address to arrange a time.",
    "",
    "Here is what you asked us to focus on:",
    `Areas to improve: ${goals}`,
    `Industry: ${data.industry}`,
    `Country: ${data.country}`,
    "",
    "If you would like to add anything, reply to this email.",
    "",
    `If you did not make this request, you can ignore this message, or write to ${meta.contactEmail} and we will delete it.`,
    "",
    `How we handle your information: ${privacyUrl}`,
    "",
    "Mantle360",
    "Organizational Knowledge & Capability Platform",
  ].join("\n");
  const logoUrl = `${meta.siteUrl}/images/brand/logo-email.png`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#1F2937;max-width:560px;background:#ffffff;padding:24px">
<p style="margin:0 0 24px"><img src="${escapeHtml(logoUrl)}" width="180" alt="Mantle360" style="display:block;border:0;height:auto"></p>
<p>Hello ${escapeHtml(name)},</p>
<p>Thank you for requesting a Mantle360 demonstration. We have received your request, and a member of our team will contact you at this email address to arrange a time.</p>
<p><strong>Here is what you asked us to focus on</strong><br>Areas to improve: ${escapeHtml(goals)}<br>Industry: ${escapeHtml(data.industry)}<br>Country: ${escapeHtml(data.country)}</p>
<p>If you would like to add anything, reply to this email.</p>
<p style="color:#4B5563;font-size:13px">If you did not make this request, you can ignore this message, or write to ${escapeHtml(meta.contactEmail)} and we will delete it. <a href="${escapeHtml(privacyUrl)}" style="color:#0A7A74">How we handle your information</a>.</p>
<p style="color:#0B1F3B"><strong>Mantle360</strong><br>Organizational Knowledge &amp; Capability Platform</p>
</div>`;
  return { subject: "We received your Mantle360 demonstration request", text, html };
}
