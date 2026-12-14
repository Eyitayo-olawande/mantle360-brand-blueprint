import { describe, expect, it } from "vitest";
import { demoRequestSchema, isPersonalEmail, rejectedDemoSubmission } from "@/lib/demo-schema";

const valid = {
  fullName: "Ada Obi", workEmail: "ada@company.com", organization: "Company Ltd", jobTitle: "HR Director",
  industry: "Healthcare", country: "Nigeria", goals: ["Employee onboarding"], consent: true as const, elapsedMs: 9000,
};

describe("demo request validation", () => {
  it("accepts a complete request", () => {
    expect(demoRequestSchema.safeParse(valid).success).toBe(true);
  });
  it("requires consent", () => {
    expect(demoRequestSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
  it("requires at least one improvement area", () => {
    expect(demoRequestSchema.safeParse({ ...valid, goals: [] }).success).toBe(false);
  });
  it("rejects an invalid email", () => {
    expect(demoRequestSchema.safeParse({ ...valid, workEmail: "not-an-email" }).success).toBe(false);
  });
  it("flags personal email domains", () => {
    expect(isPersonalEmail("x@gmail.com")).toBe(true);
    expect(isPersonalEmail("x@company.com")).toBe(false);
  });
  it("never reports an unsaved fast submission as successful", () => {
    expect(rejectedDemoSubmission({ elapsedMs: 2999 })).toEqual({ ok: false, error: "Your request wasn't sent. Please review your details and try again." });
  });
  it("allows a submission at the three-second threshold", () => {
    expect(rejectedDemoSubmission({ elapsedMs: 3000 })).toBeNull();
  });
  it("does not report a filled honeypot as successful", () => {
    expect(rejectedDemoSubmission({ elapsedMs: 9000, website: "bot.example" })?.ok).toBe(false);
  });
});
