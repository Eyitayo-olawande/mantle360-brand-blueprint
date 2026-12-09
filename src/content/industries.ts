export interface Industry {
  slug: string;
  name: string;
  summary: string;
  context: string;
  useCases: { title: string; body: string }[];
  capabilities: string[];
}

export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial services and insurance",
    summary: "Policy accountability, product knowledge and readiness in regulated environments.",
    context: "Banks, insurers and other financial institutions operate under extensive policies and procedures, with frequent change. Employees need current guidance, and the institution needs evidence that policies reached and were acknowledged by the right people.",
    useCases: [
      { title: "Policy acknowledgement at scale", body: "Distribute updated policies to branches and departments and keep a record of acknowledgement." },
      { title: "Product and procedure knowledge", body: "Give front-line teams one trusted source for product information and operating procedures." },
      { title: "Readiness for new roles", body: "Assess understanding before employees take on new responsibilities." },
    ],
    capabilities: ["compliance", "knowledge", "assessment"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Accessible protocols, consistent onboarding and evidence of understanding.",
    context: "Healthcare organizations depend on staff following current protocols and procedures. New staff must be onboarded consistently, and leaders need visibility into who has completed required learning.",
    useCases: [
      { title: "Protocol and procedure library", body: "Keep clinical and administrative guidance organized and current." },
      { title: "Structured staff onboarding", body: "Give every new team member a consistent introduction to how the organization works." },
      { title: "Mandatory learning tracking", body: "See completion of required learning across departments and shifts." },
    ],
    capabilities: ["knowledge", "learning", "compliance"],
  },
  {
    slug: "manufacturing-distribution",
    name: "Manufacturing and distribution",
    summary: "Operational know-how that doesn't leave with experienced staff.",
    context: "Operational knowledge in plants, warehouses and distribution networks often lives with long-serving employees. When they move on, processes can depend on people who are no longer there.",
    useCases: [
      { title: "Standard operating procedures", body: "Capture and distribute SOPs so every site works to the same standard." },
      { title: "Knowledge continuity", body: "Document critical processes before experienced employees retire or move on." },
      { title: "Role readiness", body: "Assess operators and supervisors before they take on new responsibilities." },
    ],
    capabilities: ["knowledge", "assessment", "people"],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Staff development and institutional policy, connected.",
    context: "Schools, colleges and universities rely on staff who understand institutional policies and are supported in their professional development.",
    useCases: [
      { title: "Staff onboarding", body: "Introduce new academic and administrative staff to institutional policies and practice." },
      { title: "Professional development", body: "Structure development paths for staff across departments." },
      { title: "Policy attestation", body: "Keep a record of staff acknowledgement of key institutional policies." },
    ],
    capabilities: ["learning", "compliance", "people"],
  },
  {
    slug: "professional-services",
    name: "Professional and business services",
    summary: "Turn expertise into an organizational asset.",
    context: "In professional services the product is expertise. Methodologies, templates and lessons learned need to be shared, not held by individuals.",
    useCases: [
      { title: "Methodology library", body: "Keep methodologies, templates and guidance in one structured place." },
      { title: "Graduate and associate development", body: "Structure learning paths for new professionals." },
      { title: "Capability visibility", body: "See development progress and capability across practices." },
    ],
    capabilities: ["knowledge", "learning", "insights"],
  },
  {
    slug: "government-public-institutions",
    name: "Government and public institutions",
    summary: "Institutional memory and accountability for public service.",
    context: "Public institutions carry long-standing knowledge and are accountable for how policies are communicated and followed, often through leadership and staff transitions.",
    useCases: [
      { title: "Institutional memory", body: "Preserve guidance and procedures across leadership and staff transitions." },
      { title: "Circular and policy acknowledgement", body: "Distribute circulars and policies and record acknowledgement." },
      { title: "Civil service development", body: "Structure learning and assess readiness across departments." },
    ],
    capabilities: ["knowledge", "compliance", "learning"],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
