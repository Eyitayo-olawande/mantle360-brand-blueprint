# Mantle360 — Corporate & Product Website Plan

## 1. Strategic reading of the brief

- **Positioning:** "The Intelligence Behind Organisational Performance." Mantle360 is a new category (Organisational Knowledge & Capability Platform), not an LMS, HRIS or eLibrary. The site has to show it is one connected system first, and only then go into detail.
- **Audience:** Decision-makers at mid-to-large organisations, starting in Nigeria and Africa with a global posture: CHROs/HR directors, L&D heads, compliance and risk officers, COOs, CEOs/MDs, and IT/digital leaders who evaluate platforms.
- **Narrative arc:** Fragmented knowledge → knowledge lost when people leave → employees can't find what they need → no accountability or visibility → Mantle360 connects all four.
- **Conversion goal:** Qualified demo requests. The Readiness Assessment is a secondary lead magnet.
- **Tone:** Calm, institutional, precise and editorial. Closer to a consultancy or research institute than to a startup.

## 2. Creative concept — "The Institutional Lattice"

The signature visual idea: knowledge is a **structure an organisation builds over time**, like architecture or strata ("mantle" also means the earth's layer under the surface).

- **Primary motif:** a thin-line architectural lattice. Nodes are knowledge, people and policies; lines are connections. Fragments drift apart and then lock into a coherent structure.
- **The 360 mark:** an open circle drawn as a 360° arc with six nodes on it (the six capabilities). This arc runs through the hero, the ecosystem section and loading states.
- **Strata:** horizontal layered bands are used as section dividers and in the How It Works section (knowledge settling into the foundation).
- **Copper** marks only "what matters": the active node, an index number, a single key word in a headline.
- **Imagery:** no photography in v1. Visuals are SVG compositions plus carefully composed product UI previews.

## 3. Sitemap

```text
/                     Home
/platform             Platform overview (the connected system)
  /platform/knowledge
  /platform/learning
  /platform/assessment
  /platform/compliance
  /platform/people
  /platform/insights
/solutions            Industries overview
  /solutions/$industry   (6 industries, data-driven template)
/resources            Resource hub (filterable)
  /resources/$slug       Article / guide template
/readiness            "How connected is your organisation's knowledge?"
/about                About Mantle360
/demo                 Request a Demonstration
/privacy              Privacy Policy
/terms                Terms of Use
404
```

**Primary nav:** Platform (mega menu with the 6 capabilities) · Solutions · Resources · About · [Assess readiness] · **Book a Demonstration** (teal).
**Footer:** navy, with a large wordmark, the tagline, sitemap columns, legal links and a contact email.

## 4. Homepage structure

1. **Hero:** an oversized headline across about 8 columns. "remember" is set in copper italic weight. The supporting copy and two CTAs sit below. On the right, an animated SVG lattice drifts from scattered fragments into the 360 arc as the page loads, with a gentle parallax on the pointer. A small mono caption reads "Organisational Knowledge & Capability Platform".
2. **The organisational challenge:** an editorial index list with large numbers 01–04 on the left. Selecting a challenge expands it in place and shows the explanation and Mantle360's response side by side on a split rule. It works as an accordion on mobile. No cards.
3. **Ecosystem:** a 360 ring with Mantle360 at the centre and six nodes around it. Hovering or focusing a node lights its connections, and a side panel shows what it does, the problem it addresses, its value, and a link to "Explore Knowledge". Keyboard users can tab and use arrow keys through the nodes. On mobile it becomes a horizontal segmented selector above the panel.
4. **Product showcase:** a sticky split layout. The left column scrolls through the five journeys, and the right column swaps a framed UI mockup (discover knowledge, learning path, policy acknowledgement, assessment, insights dashboard). Every mockup is labelled "Representative interface". On mobile, journeys stack with an inline preview for each.
5. **Knowledge Continuity Experience (signature):** a two-state interactive scenario: "An experienced employee leaves". In state A, a person node with dependent process nodes is removed, its connections fray, and four issues are annotated. A control ("Connect the knowledge") switches to state B: the knowledge is documented, the connections reroute to the knowledge base, and the successor node gets access. It can be scrubbed by step buttons, not only by scroll, so it stays accessible. A caveat line notes that software supports but does not replace handover practice.
6. **How it works:** four strata bands (Preserve → Develop → Strengthen → Understand). Each band is a layer that rises on scroll, and a copper line links them upward. It reads as a foundation, not as a flowchart.
7. **Industry applications:** a typographic list of six industries. Hovering or tapping one shows 2–3 use cases in a sliding panel, with links to the industry pages.
8. **Business outcomes:** five outcomes as a large editorial statement list on navy, each with a small line glyph. No numbers or statistics.
9. **Resources:** an asymmetric layout with one featured long-read and three smaller items in mixed formats (Guide, Insight, Video, Product update). Content comes from the resources data layer.
10. **Readiness teaser:** a slim band: "How connected is your organisation's knowledge? Take the 5-minute self-assessment →".
11. **Closing conversion:** a full navy section with the lattice resolved. Headline, copy, and the "Book a Personalised Demonstration" and "Explore the Platform" CTAs.

## 5. Design system

- **Colour tokens (oklch in styles.css):** navy (`--brand-navy`), teal (`--primary`, action), copper (`--accent-copper`, highlights only), ivory (`--background`), white (`--card`), mist (`--muted`), slate (`--muted-foreground`). Roughly 60% ivory/white, 25% navy, 10% teal, 5% copper or less. All text pairs are checked against WCAG AA.
- **Typography:** Manrope (headings and body), plus a monospace accent (JetBrains Mono) for index numbers and labels. Fluid scale with clamp(): Display 64–120px, H1 48–80, H2 36–56, H3 24–32, body 17–19, label 12 mono uppercase. Line length is capped at about 64ch and headlines use tight leading (1.0–1.05).
- **Grid:** 12 columns, 1440 max width, generous vertical rhythm (section padding 120–200px desktop, 72–96px mobile). An 8px spacing scale.
- **Shape:** mostly square or 2px radius. Hairline 1px rules are used instead of boxes. Buttons are rectangular with an arrow that shifts on hover.
- **Motion:** 200–600ms with an ease-out-expo curve. Elements reveal on scroll once, SVG lines draw in with stroke-dashoffset, and the hero lattice animates. Everything respects `prefers-reduced-motion`. No 3D library.

## 6. Reusable components

Layout: `SiteHeader` (with mega menu and mobile sheet), `SiteFooter`, `Section` (tone: ivory/white/mist/navy), `Container`, `Eyebrow`, `DisplayHeading`, `CTAGroup`, `StrataDivider`.
Visual: `LatticeField` (configurable SVG network), `Mark360`, `UIFrame` (browser/app chrome with a "Representative interface" label), mockup screens per journey.
Interactive: `EditorialIndex` (challenge list), `EcosystemRing`, `JourneyShowcase`, `ContinuityExperience`, `ValueStrata`, `IndustryList`, `OutcomeStatements`, `ResourceGrid`, `ReadinessQuiz`.
Page templates: `CapabilityPageTemplate`, `IndustryPageTemplate`, `ArticleTemplate`, `LegalTemplate`.
Content data: `capabilities.ts`, `industries.ts`, `resources` (database-backed), `readiness-model.ts`.

## 7. Key flows

**Demo request (/demo):** a two-column page (value reassurance on the left, form on the right) with these fields: name, work email (personal domains warned), organisation, job title, industry (select), country (select), improvement goal (multi-select plus free text). It includes a consent checkbox, a privacy notice link, a honeypot field and a time-to-submit check. Submissions are validated on the server and stored in Lovable Cloud, with an owner email notification. The site shows clear success, error and retry states and never fakes success. An analytics event `demo_request_submitted` fires.

**Readiness assessment (/readiness):** 5 areas × 4 questions, each on a 0–4 scale. The scoring is shown on screen: area score = average/4×100, and overall = mean of the areas. Maturity levels: Fragmented (0–39), Emerging (40–59), Developing (60–79), Connected (80–100). Results show an area breakdown chart and recommendations per weak area, with a CTA to discuss them (prefilled demo form). The page is labelled "Indicative self-assessment — not an audited or certified rating". The question model is a data file, so it can be extended later.

## 8. Implementation phases

1. **Creative foundation:** tokens, fonts, header/footer, Section primitives, LatticeField, Mark360, and SEO head defaults. Review checkpoint.
2. **Homepage:** all 11 sections, Continuity Experience and mockups. Review checkpoint.
3. **Responsive refinement:** 375 / 768 / 1280 / 1440 passes, touch interactions, reduced motion.
4. **Backend and conversion:** enable Lovable Cloud, demo request storage, owner notification email, `/demo` page, analytics event hooks.
5. **Remaining pages:** platform overview plus 6 capability pages, solutions plus 6 industries, about, resources hub plus article template (database-backed, seeded with clearly drafted sample articles), readiness assessment, privacy/terms.
6. **QA:** links, keyboard/a11y audit, metadata and OG per route, sitemap.xml/robots, performance, form error states, scoring tests.

## Technical details

- Stack: the existing TanStack Start + Tailwind v4 template. One route file per page with its own `head()` (title, description, og:*). Industry and article pages use `$param` routes fed by data/loaders.
- Fonts are loaded with `<link>` in the root head. Tokens live in `src/styles.css`.
- Lovable Cloud: tables `demo_requests` and `resources` (with category, format, slug, body, published flag), with row-level security: the public can insert demo requests only, and can read only published resources. Server-side validation with zod.
- No new heavy dependencies: SVG plus CSS/Web Animations; IntersectionObserver for reveals; framer-motion only if a specific interaction needs it.
- Analytics: a small `track(event, props)` wrapper, ready for GA/Plausible once one is chosen.
- Tests: readiness scoring and maturity thresholds; demo form validation rules.

## Gaps, assumptions & decisions needing clarification

- **Logo:** none was provided. Assumed: a typographic wordmark "MANTLE360" with the 360 arc mark created for now.
- **Product screenshots:** none were provided. Assumed: representative mockups that are clearly labelled.
- **Demo notification:** which email address should receive demo requests? Is a CRM (HubSpot, Salesforce, Zoho) planned?
- **Analytics provider:** GA4, Plausible or none for now?
- **Font:** Manrope (assumed) or Inter.
- **Company facts for About:** founding story, leadership, headquarters, contact details and legal entity name are needed. Without them, About will cover only mission and approach.
- **Legal pages:** Privacy and Terms need lawyer-approved text (NDPR/NDPA and GDPR). Assumed: structured drafts marked as drafts for review.
- **Capability status:** which features exist today versus on the roadmap? Assumed: all six as described, with nothing extra.
- **Resources:** is there real content to launch with? Assumed: 3–4 drafted sample articles, flagged for replacement.
- **Language/region:** English (UK spelling) only. Currency and pricing are not shown.
- **Pricing page:** not in the brief, so not planned.

## Optional ideas

- A dedicated landing page for each industry with tailored copy (template planned; content later).
- A downloadable PDF report from the readiness results.
- A newsletter sign-up for insights.
