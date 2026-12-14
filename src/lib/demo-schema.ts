import { z } from "zod";

export const industryOptions = [
  "Financial services and insurance",
  "Healthcare",
  "Manufacturing and distribution",
  "Education",
  "Professional and business services",
  "Government and public institutions",
  "Other",
];

export const countryOptions = [
  "Nigeria", "Ghana", "Kenya", "South Africa", "Egypt", "Rwanda", "Côte d'Ivoire", "Senegal", "Uganda", "Tanzania",
  "United Kingdom", "United States", "United Arab Emirates", "Other",
];

export const goalOptions = [
  "Preserve institutional knowledge",
  "Employee onboarding",
  "Structured learning and development",
  "Policy acknowledgement and accountability",
  "Employee assessment and readiness",
  "Visibility into capability gaps",
];

const personalDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com", "live.com", "ymail.com"];
export function isPersonalEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase().trim();
  return domain ? personalDomains.includes(domain) : false;
}

export const demoRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  workEmail: z.string().trim().email("Enter a valid email address").max(200),
  organization: z.string().trim().min(2, "Enter your organization").max(160),
  jobTitle: z.string().trim().min(2, "Enter your job title").max(120),
  industry: z.string().refine((v) => industryOptions.includes(v), "Select an industry"),
  country: z.string().refine((v) => countryOptions.includes(v), "Select a country"),
  goals: z.array(z.string().refine((v) => goalOptions.includes(v))).min(1, "Select at least one area").max(goalOptions.length),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { message: "Please confirm you agree to be contacted" }),
  source: z.string().max(60).optional(),
  // Spam protection
  website: z.string().max(0).optional(),
  elapsedMs: z.number().int().nonnegative(),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;

/** Spam checks must never report an unsaved request as received. */
export function rejectedDemoSubmission(data: Pick<DemoRequestInput, "website" | "elapsedMs">): { ok: false; error: string } | null {
  return data.website || data.elapsedMs < 3000
    ? { ok: false, error: "Your request wasn't sent. Please review your details and try again." }
    : null;
}
