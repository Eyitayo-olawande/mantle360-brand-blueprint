export type CapabilityId = "knowledge" | "learning" | "assessment" | "compliance" | "people" | "insights";

export interface Capability {
  id: CapabilityId;
  index: string;
  name: string;
  short: string;
  headline: string;
  does: string;
  how: string;
  journey: string;
  problem: string;
  value: string;
  features: { title: string; body: string }[];
  useCases: string[];
  connects: CapabilityId[];
  seoTitle: string;
  seoDescription: string;
}

export const capabilities: Capability[] = [
  {
    id: "knowledge",
    journey: "Document the guidance people need. The library gives learning and policy requirements a common home.",
    index: "01",
    name: "Knowledge",
    short: "One trusted home for what your organization knows.",
    headline: "Institutional knowledge, organized and within reach.",
    does: "Centrally manages organizational documents, policies, procedures, guidelines and learning resources in one structured, searchable environment.",
    how: "Administrators organize library items and set requirements by department, role level or unit; employees search the library for current guidance.",
    problem: "Critical knowledge sits in inboxes, shared drives and people's heads, so employees can't find it and it disappears when they leave.",
    value: "Employees find authoritative guidance faster, and the organization keeps what it has learned.",
    features: [
      { title: "Structured repository", body: "Organize documents, policies, procedures and guidelines by department, function and topic." },
      { title: "Search and discovery", body: "Help employees find the right, current version of the guidance they need to do their work." },
      { title: "Learning resources", body: "Keep learning materials alongside the operational knowledge they relate to." },
      { title: "Version clarity", body: "Make it clear which document is current, so outdated guidance stops circulating." },
    ],
    useCases: ["Centralizing standard operating procedures", "Building a departmental knowledge base", "Preserving guidance before an experienced employee retires"],
    connects: ["learning", "compliance", "assessment"],
    seoTitle: "Organizational Knowledge Management — Mantle360 Knowledge",
    seoDescription: "Centralize policies, procedures, guidelines and learning resources so institutional knowledge stays organized, current and accessible.",
  },
  {
    id: "learning",
    journey: "Turn guidance into a structured path. Track employee progress through organizational and departmental learning.",
    index: "02",
    name: "Learning",
    short: "Structured development, from first day to full capability.",
    headline: "Structured learning that builds real capability.",
    does: "Delivers employee onboarding, structured learning paths and departmental development, with progress tracking for every learner.",
    how: "Administrators create department-specific learning paths, nominate employees and follow progress through a common learning journey.",
    problem: "Onboarding is inconsistent, development is ad hoc and nobody can see who has learned what.",
    value: "Give new employees a consistent learning path and make development progress visible.",
    features: [
      { title: "Onboarding journeys", body: "Give every new employee a consistent, structured introduction to the organization and their role." },
      { title: "Learning paths", body: "Sequence content into paths for roles, departments and development goals." },
      { title: "Departmental development", body: "Let each department develop its people around its own knowledge and standards." },
      { title: "Progress tracking", body: "See where each learner is, what they have completed and what remains." },
    ],
    useCases: ["Standardizing new-hire onboarding", "Role-based development paths", "Mandatory departmental training"],
    connects: ["knowledge", "assessment", "people"],
    seoTitle: "Corporate Learning, Development & Employee Onboarding — Mantle360 Learning",
    seoDescription: "Structured onboarding, learning paths and departmental development with progress tracking for every employee.",
  },
  {
    id: "assessment",
    journey: "Check understanding after learning. Results help identify where further development is needed.",
    index: "03",
    name: "Assessment",
    short: "Know what people understand, not just what they've read.",
    headline: "Evidence of understanding and readiness.",
    does: "Evaluates general aptitude, organizational knowledge, employee understanding and readiness.",
    how: "Administrators create assessments, set questions, pass marks and durations, assign participants and review results.",
    problem: "Completion is not comprehension. Organizations rarely know whether people actually understand what they need to.",
    value: "Leaders gain evidence of readiness and can target development where it matters.",
    features: [
      { title: "Aptitude assessment", body: "Evaluate general aptitude for recruitment, placement and development decisions." },
      { title: "Knowledge checks", body: "Test understanding of organizational policies, procedures and guidance." },
      { title: "Readiness evaluation", body: "Assess understanding to inform preparation for new roles, responsibilities or changes." },
      { title: "Results and gaps", body: "Surface where understanding is strong and where it needs support." },
    ],
    useCases: ["Post-onboarding knowledge checks", "Readiness before promotion or role change", "Verifying understanding of a new policy"],
    connects: ["learning", "knowledge", "insights"],
    seoTitle: "Employee Assessment & Readiness Evaluation — Mantle360 Assessment",
    seoDescription: "Evaluate aptitude, organizational knowledge, understanding and readiness with structured employee assessments.",
  },
  {
    id: "compliance",
    journey: "Record policy acknowledgement separately from assessment results, keeping accountability distinct from understanding.",
    index: "04",
    name: "Compliance",
    short: "From distributing policies to evidencing accountability.",
    headline: "Accountability you can evidence.",
    does: "Manages policy acknowledgement, document attestation, mandatory learning and accountability evidence.",
    how: "Required-reading rules target documents by department, role level or unit, while reports show acknowledgement status and follow-up needs.",
    problem: "Emailing a policy does not prove anyone has read, understood or accepted it.",
    value: "The organization holds a clear record of who acknowledged what, and when.",
    features: [
      { title: "Policy acknowledgement", body: "Distribute policies and capture each employee's acknowledgement." },
      { title: "Document attestation", body: "Ask employees to attest to key documents and keep the record." },
      { title: "Mandatory learning", body: "Assign required learning and follow it through to completion." },
      { title: "Accountability evidence", body: "Keep a record of acknowledgements, attestations and completions." },
    ],
    useCases: ["Rolling out an updated code of conduct", "Annual policy attestation", "Tracking mandatory training completion"],
    connects: ["knowledge", "learning", "insights"],
    seoTitle: "Policy Acknowledgement & Attestation — Mantle360 Compliance",
    seoDescription: "Distribute policies, capture acknowledgement and attestation, and keep evidence of accountability across your organization.",
  },
  {
    id: "people",
    journey: "Connect roles, employee records and reviewed training nominations to individual development activity.",
    index: "05",
    name: "People",
    short: "The people behind your organization's capability.",
    headline: "Capability, managed person by person.",
    does: "Holds employee records, development assignments, learning nominations and capability management.",
    how: "Employee records, role assignments and training nominations connect each person to the development they need, with review and approval built in.",
    problem: "Development decisions are made without a clear view of each person's role, assignments and progress.",
    value: "Managers develop people deliberately, with each employee's development in one place.",
    features: [
      { title: "Employee records", body: "Maintain the employee information development and accountability depend on." },
      { title: "Development assignments", body: "Assign learning and assessments to individuals, teams or departments." },
      { title: "Learning nominations", body: "Nominate employees for development programs and track the outcome." },
      { title: "Capability management", body: "Build a picture of capability across roles and teams." },
    ],
    useCases: ["Nominating high-potential employees for programs", "Assigning development by department", "Preparing successors for critical roles"],
    connects: ["learning", "assessment", "insights"],
    seoTitle: "Employee Capability Development — Mantle360 People",
    seoDescription: "Employee records, development assignments, learning nominations and capability management in one connected platform.",
  },
  {
    id: "insights",
    journey: "Review learning, assessment and acknowledgement measures together to decide where to follow up.",
    index: "06",
    name: "Insights",
    short: "Visibility into how your organization is really doing.",
    headline: "See capability across the whole organization.",
    does: "Gives management visibility into learning, assessments, policy acknowledgement, knowledge and capability gaps.",
    how: "Reports bring library usage, learning completions, assessment results and acknowledgements into organization-wide and departmental views.",
    problem: "Leaders can't see learning progress, policy accountability or capability gaps until they cause problems.",
    value: "Management makes informed decisions about people, risk and development.",
    features: [
      { title: "Learning visibility", body: "Track learning progress by person, team and department." },
      { title: "Assessment results", body: "Understand assessment outcomes across the organization." },
      { title: "Acknowledgement status", body: "See which policies have been acknowledged and where follow-up is needed." },
      { title: "Capability gaps", body: "Use learning and assessment evidence to identify areas that need development or follow-up." },
    ],
    useCases: ["Board and executive reporting on learning", "Monitoring policy acknowledgement", "Identifying departmental capability gaps"],
    connects: ["assessment", "compliance", "people"],
    seoTitle: "Organizational Performance Insights & Reporting — Mantle360 Insights",
    seoDescription: "Management visibility into learning, assessments, policy acknowledgement and capability gaps across your organization.",
  },
];

export function getCapability(id: string): Capability | undefined {
  return capabilities.find((c) => c.id === id);
}
