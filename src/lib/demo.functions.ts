import { createServerFn } from "@tanstack/react-start";
import { demoRequestSchema, rejectedDemoSubmission } from "./demo-schema";
import { clientKey, createRateLimiter } from "./rate-limit";

// At most 5 submissions per connection every 10 minutes, to slow automated abuse.
const demoLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => demoRequestSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; error: string }> => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { allowed } = demoLimiter(clientKey(getRequest().headers));
    if (!allowed) return { ok: false, error: "Too many requests from your connection. Please try again in a few minutes." };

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
