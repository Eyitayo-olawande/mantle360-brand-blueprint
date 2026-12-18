import { createServerFn } from "@tanstack/react-start";
import { demoRequestSchema, rejectedDemoSubmission } from "./demo-schema";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => demoRequestSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; error: string }> => {
    const rejected = rejectedDemoSubmission(data);
    if (rejected) return rejected;

    try {
      const { getDb } = await import("@/lib/db.server");
      const sql = getDb();
      await sql`
        INSERT INTO public.demo_requests
          (full_name, work_email, organization, job_title, industry, country, goals, message, consent, source)
        VALUES
          (${data.fullName}, ${data.workEmail}, ${data.organization}, ${data.jobTitle}, ${data.industry},
           ${data.country}, ${data.goals}::text[], ${data.message ?? null}, ${data.consent}, ${data.source ?? null})
      `;
      return { ok: true };
    } catch (error) {
      console.error("demo_requests insert failed", error);
      return { ok: false, error: "We couldn't send your request. Please try again." };
    }
  });
