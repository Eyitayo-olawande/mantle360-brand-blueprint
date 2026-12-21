// Text of the legal pages. Facts that belong to the business (legal name, address, retention period,
// governing law) come from src/content/company.ts so they can be corrected in one place.
// House rules for site copy: US English, no em dashes.
import { company } from "./company";

export type LegalSection = { heading: string; body: string[]; list?: string[]; after?: string[] };

/** Legal pages are hidden from search engines and the sitemap until the legal entity name is supplied. */
export const legalPagesPublished = company.legalName !== null;

const email = company.demoEmail;
const operator = company.legalName
  ? `This website is operated by ${company.legalName}${company.headquarters ? `, ${company.headquarters}` : ""} ("Mantle360", "we" or "us").`
  : `This website is operated by Mantle360 ("we" or "us").`;
const address = company.headquarters ? ` Our address is ${company.headquarters}.` : "";

export const privacySections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `This Privacy Policy explains how personal data is collected and used through ${company.siteUrl.replace("https://", "")}. ${operator} We are the data controller for the personal data described below.`,
      `You can reach us at ${email}.${address}`,
    ],
  },
  {
    heading: "Information we collect",
    body: ["We collect personal data in two ways."],
    list: [
      "Information you give us. When you request a demonstration, you give us your full name, work email address, organization, job title, industry, country, the areas you want to improve and, if you choose, a message. We also record that you agreed to be contacted and which page the request came from.",
      "Information collected automatically. Our web server keeps logs that include your IP address, the pages requested, the date and time, and your browser type. We also use your IP address briefly, in memory only, to limit how many requests one connection can send to the form.",
    ],
    after: [
      "The readiness assessment runs in your browser. Your answers are not sent to us and are not stored.",
      "The website does not use advertising cookies or third-party analytics, and it does not set cookies or store anything in your browser for analytics. To understand which pages are useful, our own server counts page views and button clicks. Each count records the page, the event and, for a first visit, the website that referred you. It does not record your IP address, browser details or any identifier, and it is not linked to any demonstration request. Visitors whose browser sends Do Not Track or Global Privacy Control are not counted.",
    ],
  },
  {
    heading: "How we use information",
    body: ["We use personal data to:"],
    list: [
      "respond to your request, arrange and deliver a demonstration, and send you an automatic email confirming that we received it;",
      "notify our team of your request by email so that someone can follow up;",
      "keep the website secure, prevent spam and abuse, and fix technical faults; and",
      "meet our legal obligations.",
    ],
    after: ["We do not sell personal data, and we do not use it to make automated decisions that have legal effects on you."],
  },
  {
    heading: "Legal basis (NDPA and GDPR)",
    body: ["Under the Nigeria Data Protection Act, 2023 (NDPA) and, where they apply, the UK and EU General Data Protection Regulations, we rely on the following legal bases."],
    list: [
      "Consent, when you tick the box on the demonstration form to agree to be contacted and to have your details stored. You can withdraw your consent at any time.",
      "Legitimate interests, for keeping the website secure, preventing spam and keeping server logs. We balance these interests against your rights and freedoms.",
      "Legal obligation, where the law requires us to keep or disclose information.",
    ],
  },
  {
    heading: "Sharing and international transfers",
    body: ["We share personal data only with service providers that help us run the website and handle your request. They may use it only for that purpose."],
    list: [
      "Hosting: DigitalOcean hosts the website and its database on servers in London, United Kingdom.",
      "Email delivery: a transactional email provider sends our confirmation and notification emails.",
      "Email forwarding: Namecheap forwards messages sent to our demonstration email address.",
      "Fonts: the website loads typefaces from Google Fonts, so Google receives your IP address and browser details when a page loads.",
    ],
    after: [
      "These providers may process data outside Nigeria, including in the United Kingdom and the United States. When we transfer personal data out of Nigeria, we do so only with the safeguards the NDPA requires, such as contractual protections.",
      "We may also disclose information when the law requires it or to protect rights, safety and security.",
    ],
  },
  {
    heading: "Retention",
    body: [
      `We keep demonstration requests for up to ${company.demoRequestRetentionMonths} months after our last contact with you, and then delete or anonymize them, unless you ask us to delete them sooner or the law requires us to keep them longer.`,
      "Server logs are kept for about 14 days. Backups of the request database are also kept for 14 days, so a deleted record can remain in a backup until that backup expires.",
    ],
  },
  {
    heading: "Security",
    body: [
      "We protect personal data with measures such as encryption in transit (HTTPS), restricted access to our servers and database, and regular backups. No system is completely secure, so we cannot guarantee absolute security.",
      "If a data breach is likely to put your rights at risk, we will notify you and the regulator as the law requires.",
    ],
  },
  {
    heading: "Your rights",
    body: ["You have the right to:"],
    list: [
      "ask for a copy of the personal data we hold about you;",
      "ask us to correct data that is wrong or incomplete;",
      "ask us to delete your data;",
      "ask us to restrict how we use it, or object to our use of it;",
      "receive your data in a portable format, where this applies; and",
      "withdraw your consent at any time, without affecting use that happened before you withdrew it.",
    ],
    after: [
      `To use any of these rights, email ${email}. We may need to confirm your identity first, and we aim to respond within 30 days.`,
      "You can also complain to the Nigeria Data Protection Commission, or to the data protection authority in your own country.",
    ],
  },
  {
    heading: "Children",
    body: ["This website is for business visitors and is not directed at anyone under 18. We do not knowingly collect personal data from children."],
  },
  {
    heading: "Changes to this policy",
    body: ["We may update this policy from time to time. The date at the top of this page shows when it last changed. We will make material changes easy to see on this page."],
  },
  {
    heading: "Contact",
    body: [`For questions about this policy or about your personal data, email ${email}.${address}`],
  },
];

export const termsSections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: [`By using ${company.siteUrl.replace("https://", "")} you agree to these terms. ${operator} If you do not agree, please do not use the website.`],
  },
  {
    heading: "Use of the website",
    body: ["You may use the website for lawful business purposes. You must not:"],
    list: [
      "try to gain unauthorized access to the website, its servers or its data, or interfere with its security or operation;",
      "send automated requests, scrape the website at scale, or overload it;",
      "submit false information, or details belonging to someone else without their permission;",
      "introduce malware or other harmful code; or",
      "use the website to break the law or to infringe the rights of others.",
    ],
  },
  {
    heading: "Demonstration requests",
    body: [
      "Submitting a request does not create a contract and does not guarantee that we will provide a demonstration. Any commercial relationship will be covered by a separate written agreement.",
      "The information you provide must be accurate, and you must be entitled to give it to us. Our Privacy Policy explains how we handle it.",
    ],
  },
  {
    heading: "Website content",
    body: [
      "Descriptions, screenshots and examples on this website show what the platform can do. Product screenshots show the actual interface with an organization-specific configuration, and may not match every deployment. Features and availability can change, and we confirm them in writing before any purchase.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The website and its content, including the Mantle360 name and logo, text, graphics, screenshots and software, belong to us or our licensors and are protected by law.",
      "You may view the website and share links to its pages for personal or internal business use. You may not copy, modify, distribute or create derivative works from it without our written permission.",
    ],
  },
  {
    heading: "Third-party links",
    body: ["The website may link to other websites. We do not control them and are not responsible for their content or practices."],
  },
  {
    heading: "Disclaimers",
    body: [
      "The website is provided as is and as available. To the fullest extent the law allows, we exclude all warranties, express or implied, including that the website will be uninterrupted, error free or free of harmful components. Information on the website is general and is not professional advice.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the fullest extent the law allows, we are not liable for any indirect, incidental or consequential loss, or for loss of profit, data or business, arising from your use of the website.",
      "Nothing in these terms excludes or limits liability that cannot be excluded or limited by law, including liability for fraud or for death or personal injury caused by negligence.",
    ],
  },
  {
    heading: "Governing law",
    body: [`These terms are governed by the laws of ${company.governingLaw}, and its courts have jurisdiction over any dispute, subject to any mandatory rights you have under the law of your country.`],
  },
  {
    heading: "Changes to these terms",
    body: ["We may update these terms from time to time. The date at the top of this page shows when they last changed. If you keep using the website after a change, you accept the updated terms."],
  },
  {
    heading: "Contact",
    body: [`For questions about these terms, email ${email}.${address}`],
  },
];
