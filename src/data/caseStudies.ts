export type CaseStudySlug =
  | "union-bank"
  | "supa-komando"
  | "greensprings-school"
  | "haier-thermocool"
  | "we-pay"
  | "mixta";

export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: CaseStudySlug;
  client: string;
  practice: string;
  services: string;
  category: string;
  title: string;
  heroImage: string;
  heroImageAlt: string;
  metrics: readonly CaseStudyMetric[];
  problemParagraphs: readonly string[];
  solutionParagraphs: readonly string[];
  nextCaseSlug: CaseStudySlug;
  filters: readonly string[];
  summary?: string;
  headlineLines?: readonly string[];
  workHighlights?: readonly CaseStudyMetric[];
};

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  "union-bank": {
    slug: "union-bank",
    client: "Union Bank of Nigeria",
    practice: "Growth and performance marketing",
    services: "Creative strategy, digital media",
    category: "Financial services",
    title: "Digital banking campaigns that found the right customers",
    headlineLines: ["Digital banking campaigns that", "found the right customers"],
    heroImage: "/images/work/union-bank-featured.jpg",
    heroImageAlt: "Union Bank digital banking campaign visual",
    metrics: [
      { value: "3.4x", label: "more digital banking product leads" },
      {
        value: "Weekly",
        label: "creative and audiences refreshed from what the last week’s results showed",
      },
      {
        value: "One team",
        label: "strategy, creative and media working from the same numbers",
      },
    ],
    problemParagraphs: [
      "Union Bank’s digital banking products were being marketed like a branch: one broad message for everyone. Leads came in, but too few came from people who would actually open an account and use it.",
      "The brief was simple. More of the right customers, from the same kind of budget.",
    ],
    solutionParagraphs: [
      "We repositioned the campaigns around what people actually want from digital banking: simpler, faster, on their phone. Audiences were built from first-party and platform data, not guesswork.",
      "Creative was made in many variants and tested every week. Budget followed the messages and audiences that produced real leads, and the rest was cut. The result was 3.4 times more product leads.",
    ],
    nextCaseSlug: "supa-komando",
    filters: ["Marketing", "Measurement"],
    summary:
      "We repositioned Union Bank’s digital banking campaigns, built audiences from first-party data and tested creative at scale, so every naira went to people most likely to sign up.",
    workHighlights: [
      { value: "3.4x", label: "more product leads" },
      { value: "Finance", label: "creative strategy and digital media" },
    ],
  },
  "supa-komando": {
    slug: "supa-komando",
    client: "Supa Komando",
    practice: "",
    services: "",
    category: "Marketing",
    title: "An energy drink that took over youth culture, online and on campus",
    heroImage: "/images/work/supa-komando.jpg",
    heroImageAlt:
      "Reflection of a green Supa Komando bottle in a yellow-and-black motorcycle helmet visor",
    metrics: [{ value: "4.8m", label: "engagements" }],
    problemParagraphs: [],
    solutionParagraphs: [],
    nextCaseSlug: "greensprings-school",
    filters: ["Marketing"],
  },
  "greensprings-school": {
    slug: "greensprings-school",
    client: "Greensprings School",
    practice: "",
    services: "",
    category: "Marketing",
    title: "Full-funnel campaigns that filled the admissions pipeline",
    heroImage: "/images/work/greensprings.png",
    heroImageAlt: "Smiling young schoolgirl in a yellow collar uniform at a wooden classroom desk",
    metrics: [{ value: "+62%", label: "qualified enquiries" }],
    problemParagraphs: [],
    solutionParagraphs: [],
    nextCaseSlug: "haier-thermocool",
    filters: ["Marketing"],
  },
  "haier-thermocool": {
    slug: "haier-thermocool",
    client: "Haier Thermocool",
    practice: "",
    services: "",
    category: "Marketing",
    title: "Always there for you: retail demand that turns into purchases",
    heroImage: "/images/work/haier-thermocool-work.jpg",
    heroImageAlt: "Family unpacking groceries together on a white kitchen counter",
    metrics: [{ value: "+47%", label: "purchase intent" }],
    problemParagraphs: [],
    solutionParagraphs: [],
    nextCaseSlug: "we-pay",
    filters: ["Marketing"],
  },
  "we-pay": {
    slug: "we-pay",
    client: "We-pay",
    practice: "",
    services: "",
    category: "Go-to-market",
    title: "Taking an everyday wallet app to market: chat, shop and pay in one place",
    heroImage: "/images/work/we-pay.jpg",
    heroImageAlt: "Smiling young man outdoors holding a smartphone in warm sunlight",
    metrics: [{ value: "GTM", label: "launch and growth" }],
    problemParagraphs: [],
    solutionParagraphs: [],
    nextCaseSlug: "mixta",
    filters: ["Go-to-market"],
  },
  mixta: {
    slug: "mixta",
    client: "Mixta",
    practice: "",
    services: "",
    category: "Real estate",
    title: "Bringing buyers to new homes and communities",
    heroImage: "/images/work/mixta.jpg",
    heroImageAlt: "Smiling couple holding a cardboard moving box inside a sunlit new home",
    metrics: [],
    problemParagraphs: [],
    solutionParagraphs: [],
    nextCaseSlug: "union-bank",
    filters: [],
  },
};

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDIES) as CaseStudySlug[];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return Object.prototype.hasOwnProperty.call(CASE_STUDIES, slug)
    ? CASE_STUDIES[slug as CaseStudySlug]
    : undefined;
}
