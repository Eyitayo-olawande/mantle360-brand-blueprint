import { createServerFn } from "@tanstack/react-start";
import { demoRequestSchema, rejectedDemoSubmission } from "./demo-schema";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => demoRequestSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; error: string }> => {
    const rejected = rejectedDemoSubmission(data);
    if (rejected) return rejected;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("demo_requests").insert({
      full_name: data.fullName,
      work_email: data.workEmail,
      organization: data.organization,
      job_title: data.jobTitle,
      industry: data.industry,
      country: data.country,
      goals: data.goals,
      message: data.message ?? null,
      consent: data.consent,
      source: data.source ?? null,
    });
    if (error) {
      console.error("demo_requests insert failed", error);
      return { ok: false, error: "We couldn't send your request. Please try again." };
    }
    return { ok: true };
  });
