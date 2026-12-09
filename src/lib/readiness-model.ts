export interface ReadinessArea {
  id: string;
  name: string;
  questions: string[];
  recommendation: string;
}

export const scale = ["Not at all", "Rarely", "Partly", "Mostly", "Fully"] as const;

export const areas: ReadinessArea[] = [
  {
    id: "knowledge",
    name: "Knowledge management",
    questions: [
      "Our policies, procedures and guidelines are kept in one central, organized place.",
      "Employees can quickly find the current version of the guidance they need.",
      "It is clear who owns each important document and when it was last updated.",
      "Outdated documents are reliably retired.",
    ],
    recommendation: "Bring policies, procedures and guidelines into one structured repository with clear ownership and version control.",
  },
  {
    id: "learning",
    name: "Employee learning",
    questions: [
      "Every new employee follows a consistent, structured onboarding.",
      "Roles and departments have defined learning paths.",
      "We can see each employee's learning progress.",
      "Learning content is linked to the knowledge employees use at work.",
    ],
    recommendation: "Define structured onboarding and role-based learning paths, and track progress for every learner.",
  },
  {
    id: "accountability",
    name: "Policy accountability",
    questions: [
      "Employees formally acknowledge important policies.",
      "We can show who acknowledged a policy, and when.",
      "When a policy changes, affected employees review it again.",
      "Mandatory learning is tracked through to completion.",
    ],
    recommendation: "Move from distributing policies to capturing acknowledgement and attestation, with a record you can evidence.",
  },
  {
    id: "continuity",
    name: "Knowledge continuity",
    questions: [
      "Critical processes are documented, not held by one person.",
      "We capture knowledge before experienced employees leave or change roles.",
      "Handovers follow a consistent, structured approach.",
      "Successors can access the guidance their predecessor relied on.",
    ],
    recommendation: "Identify knowledge held by individuals in critical roles and capture it before transitions happen.",
  },
  {
    id: "visibility",
    name: "Assessment and capability visibility",
    questions: [
      "We assess whether employees understand what they've learned.",
      "We assess readiness before role changes or promotions.",
      "Leaders can see capability gaps across teams.",
      "Learning, assessment and compliance data can be viewed together.",
    ],
    recommendation: "Add knowledge checks and readiness assessments, and bring results together so leaders can see capability gaps.",
  },
];

export type Answers = Record<string, (number | undefined)[]>;

/** Area score: average answer (0–4) divided by 4, as a percentage, rounded. */
export function areaScore(values: (number | undefined)[]): number {
  const answered = values.filter((v): v is number => typeof v === "number");
  if (answered.length === 0) return 0;
  const avg = answered.reduce((a, b) => a + b, 0) / answered.length;
  return Math.round((avg / 4) * 100);
}

/** Overall score: mean of the area scores, rounded. */
export function overallScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

export const levels = [
  { min: 80, name: "Connected", body: "Knowledge, learning and accountability largely work together. The opportunity is to deepen visibility and sustain the discipline." },
  { min: 60, name: "Developing", body: "Strong foundations in places, with gaps that keep knowledge from working as one system." },
  { min: 40, name: "Emerging", body: "Some practices exist, but knowledge is fragmented and much depends on individuals." },
  { min: 0, name: "Fragmented", body: "Knowledge, learning and accountability operate largely in isolation. There is significant room to connect them." },
] as const;

export function maturityLevel(score: number) {
  return levels.find((l) => score >= l.min) ?? levels[levels.length - 1]!;
}
