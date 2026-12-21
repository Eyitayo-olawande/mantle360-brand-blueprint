// Company facts. Mantle360 is a product of Binary Vault Limited. Sections that read a null value stay hidden.
export const company = {
  name: "Mantle360",
  legalName: "Binary Vault Limited" as string | null,
  tagline: "Connecting knowledge, people and performance.",
  positioning: "The Intelligence Behind Organizational Performance.",
  category: "Organizational Knowledge & Capability Platform",
  siteUrl: "https://mantle360.com",
  demoEmail: "demo@mantle360.com",
  headquarters: "352 Borno Way, Yaba, Lagos, Nigeria" as string | null,
  // The same address in parts, for search engine structured data.
  addressParts: { streetAddress: "352 Borno Way", addressLocality: "Yaba", addressRegion: "Lagos", addressCountry: "NG" },
  phone: "+234 81 6662 6903" as string | null,
  phoneHref: "tel:+2348166626903",
  phoneHours: "Monday to Friday, 9am to 5pm Lagos time",
  foundingStory: null as string | null,
  leadership: [] as { name: string; role: string }[],
  // Used by the legal pages (src/content/legal.ts). Confirm each with the business owner and a lawyer.
  governingLaw: "the Federal Republic of Nigeria",
  demoRequestRetentionMonths: 24,
  legalPagesUpdated: "December 19, 2026",
};
