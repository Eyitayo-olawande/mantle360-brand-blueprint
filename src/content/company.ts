// Company facts to be supplied by Mantle360. Sections that read a null value stay hidden.
export const company = {
  name: "Mantle360",
  legalName: null as string | null,
  tagline: "Connecting knowledge, people and performance.",
  positioning: "The Intelligence Behind Organizational Performance.",
  category: "Organizational Knowledge & Capability Platform",
  siteUrl: "https://mantle360.com",
  demoEmail: "demo@mantle360.com",
  headquarters: null as string | null,
  foundingStory: null as string | null,
  leadership: [] as { name: string; role: string }[],
  // Used by the legal pages (src/content/legal.ts). Confirm each with the business owner and a lawyer.
  governingLaw: "the Federal Republic of Nigeria",
  demoRequestRetentionMonths: 24,
  legalPagesUpdated: "December 19, 2026",
};
