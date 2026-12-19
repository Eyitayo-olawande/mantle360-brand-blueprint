// Server-only. Sends the two emails for a saved demonstration request and records the outcome on its row.
// It never throws: the request is already saved, so an email problem must not turn into a failed submission.
import { company } from "@/content/company";
import type { DemoRequestInput } from "./demo-schema";
import { buildAcknowledgement, buildTeamNotification } from "./demo-emails";
import { sendEmail, type SendResult } from "./email.server";

type Sql = ReturnType<typeof import("postgres").default>;

export async function notifyDemoRequest(sql: Sql, data: DemoRequestInput, id: string, deps: { send?: typeof sendEmail } = {}) {
  const send = deps.send ?? sendEmail;
  const teamAddress = (typeof process !== "undefined" ? process.env["DEMO_NOTIFY_TO"] : undefined) || company.demoEmail;

  const team = buildTeamNotification(data, { id, submittedAt: new Date() });
  const ack = buildAcknowledgement(data, { siteUrl: company.siteUrl, contactEmail: company.demoEmail });

  const [teamResult, ackResult]: [SendResult, SendResult] = await Promise.all([
    // Reply-To is the visitor, so answering the notification writes straight to them.
    send({ to: teamAddress, subject: team.subject, text: team.text, html: team.html, replyTo: data.workEmail, idempotencyKey: `demo-${id}-team` }),
    // Reply-To is the shared mailbox, so a reply to the automatic response reaches the team.
    send({ to: data.workEmail, subject: ack.subject, text: ack.text, html: ack.html, replyTo: company.demoEmail, idempotencyKey: `demo-${id}-ack` }),
  ]);

  const problems: string[] = [];
  if (!teamResult.ok) problems.push(`team notification: ${teamResult.error}`);
  if (!ackResult.ok) problems.push(`acknowledgement: ${ackResult.error}`);
  if (problems.length > 0) console.error("demo request emails failed", { id, problems });

  try {
    await sql`
      UPDATE public.demo_requests
      SET team_notified_at = ${teamResult.ok ? new Date() : null},
          acknowledged_at = ${ackResult.ok ? new Date() : null},
          email_error = ${problems.length > 0 ? problems.join("; ").slice(0, 500) : null}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error("could not record email status", { id, error });
  }

  return { team: teamResult, acknowledgement: ackResult };
}
