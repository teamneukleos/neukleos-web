// Content shared by the desktop mega-menu and the mobile accordion.

// Practice pages share these destinations between the desktop menu and mobile accordion.
export const WHAT_WE_DO_HREF = "/what-we-do";
export const AI_PRACTICE_HREF = "/what-we-do/ai-and-digital-transformation";
export const GROWTH_PRACTICE_HREF = "/what-we-do/growth-and-performance";
export const PRODUCTS_PRACTICE_HREF = "/what-we-do/products-and-platforms";
export const CREATIVE_PRACTICE_HREF = "/what-we-do/creative-technology-and-content";
// Anchor on the homepage's "How we work" section (see app/page.tsx).
const HOW_WE_WORK = { label: "How we work", href: "/#how-we-work" };
// Same destination as the audit button in HowWeWorkSection.
export const AUDIT_HREF = "/contact";

// Illustrations are shown whole. The clip hides a stray 2px line along the
// bottom edge of the source files.
const ILLUSTRATION = "object-contain object-bottom [clip-path:inset(0_0_2px_0)]";
// Photos fill the stage, each with its own focal point.
const PHOTO = "rounded-xl object-cover";

type PracticeLink = { label: string; href: string };

export type Practice = {
  id: string;
  title: string;
  subtitle: string;
  headline: string;
  description: string;
  image: { src: string; className: string };
  primaryLink: PracticeLink;
  secondaryLink: PracticeLink;
};

export const PRACTICES: Practice[] = [
  {
    id: "ai",
    title: "AI and digital transformation",
    subtitle: "AI agents and automation inside the work you run on",
    headline: "3 days to 4 hours",
    description:
      "How we rebuild a process like claims handling around AI, inside the tools a team already uses.",
    image: { src: "/images/navigation/ai-process-preview.svg", className: ILLUSTRATION },
    primaryLink: { label: "Explore operations", href: AI_PRACTICE_HREF },
    secondaryLink: HOW_WE_WORK,
  },
  {
    id: "growth",
    title: "Growth and performance marketing",
    subtitle: "Go-to-market, performance media, testing and attribution",
    headline: "Spend where it sells",
    description:
      "Performance media, creative testing and attribution that connect every naira to commercial results.",
    image: { src: "/images/outcomes/performance-marketing.png", className: ILLUSTRATION },
    primaryLink: {
      label: "Explore growth",
      href: GROWTH_PRACTICE_HREF,
    },
    secondaryLink: HOW_WE_WORK,
  },
  {
    id: "products",
    title: "Products and platforms",
    subtitle: "Apps, portals and marketplaces, built and run for you",
    headline: "Platforms you own, not rent",
    description:
      "Apps, portals, marketplaces and membership products, built and run around your business.",
    image: { src: "/images/practices/practice-product.png", className: `${PHOTO} object-[center_55%]` },
    primaryLink: { label: "Explore products", href: PRODUCTS_PRACTICE_HREF },
    secondaryLink: HOW_WE_WORK,
  },
  {
    id: "creative",
    title: "Creative technology and content",
    subtitle: "AR, 3D, AI-made content and community from our D&AD-winning studio",
    headline: "Work people stop for",
    description: "AR, 3D, AI-made content and community from our D&AD-winning studio.",
    image: { src: "/images/practices/practice-creative.png", className: `${PHOTO} object-[center_20%]` },
    primaryLink: { label: "Explore creative", href: CREATIVE_PRACTICE_HREF },
    secondaryLink: HOW_WE_WORK,
  },
];

export const INDUSTRIES = [
  "Banks and fintech",
  "Retail and FMCG",
  "Agencies",
  "Small businesses",
  "Education",
  "Real estate",
];
