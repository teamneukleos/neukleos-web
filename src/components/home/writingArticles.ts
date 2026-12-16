export const WRITING_TABS = [
  "Latest",
  "Operations",
  "Marketing",
  "Measurement",
  "Creative",
  "For agencies",
] as const;

export type WritingTab = (typeof WRITING_TABS)[number];

type ArticleBase = {
  id: string;
  category: string;
  title: string;
  readTime: string;
  // No article routes were supplied, so every href is null for now.
  // Components render plain text instead of a link until you set one.
  href: string;
};

export type FeaturedArticle = ArticleBase & {
  layout: "featured";
  excerpt: string;
  image: string;
  imageAlt: string;
  author: { name: string; role: string; date: string; avatar: string };
};

export type ChartVisual = {
  kind: "chart";
  src: string;
  alt: string;
  // Set these to the exported chart image's real pixel size.
  width: number;
  height: number;
  tooltip?: string;
};

export type CardVisual = ChartVisual | { kind: "mosaic" };

export type CardArticle = ArticleBase & {
  layout: "card";
  visual: CardVisual;
};

export type RowArticle = ArticleBase & {
  layout: "row";
  date: string;
  thumb: string;
};

export type Article = FeaturedArticle | CardArticle | RowArticle;

// 8 tiles in reading order: row 1 left to right, then row 2 left to right.
export const creativeMosaic = {
  tooltip: "Version 212: best click-through",
  highlightIndex: 5, // second tile in the second row
  tiles: [
    { src: "/images/writing/creatives/paper-creative-01.jpg", alt: "Two women looking at a phone beside purple shutters" },
    { src: "/images/writing/creatives/paper-creative-02.jpg", alt: "Woman holding up a phone at a market stall" },
    { src: "/images/writing/creatives/paper-creative-03.jpg", alt: "Smiling woman in an apron at a counter" },
    { src: "/images/writing/creatives/paper-creative-04.jpg", alt: "Woman on the phone in a clothing studio" },
    { src: "/images/writing/creatives/paper-creative-05.jpg", alt: "Women working with laptops around a table" },
    { src: "/images/writing/creatives/paper-creative-06.jpg", alt: "Two women looking at a phone beside a basket of lemons at a market" },
    { src: "/images/writing/creatives/paper-creative-07.jpg", alt: "Colleagues reviewing papers in a warm office" },
    { src: "/images/writing/creatives/paper-creative-08.jpg", alt: "Team seated around a table in a bright room with plants" },
  ],
};

export const articles: Article[] = [
  {
    id: "ai-for-the-smallest-business",
    layout: "featured",
    category: "Field notes",
    readTime: "9 min read",
    title: "AI for the smallest business: one phone that runs the whole stall",
    excerpt:
      "Six weeks with traders in Oyingbo and Balogun. What they needed from AI was simpler than we thought, and the same rules held when we went back to the bank.",
    image: "/images/writing/featured-market.jpg",
    imageAlt: "Woman on a phone",
    author: {
      name: "Amaka Obi",
      role: "Head of Operations",
      date: "Dec 2026",
      avatar: "/images/writing/amaka-obi.png",
    },
    href: "/writing",
  },
  {
    id: "marketing-mix-modelling-nigeria",
    layout: "card",
    visual: {
      kind: "chart",
      src: "/images/writing/mmm-chart.svg",
      alt: "Stacked area chart of weekly sales by channel over 52 weeks, with a dashed marker at the peak of the TV burst",
      width: 452,
      height: 190,
      tooltip: "TV burst: +18% sales",
    },
    category: "Measurement",
    readTime: "12 min read",
    title:
      "Marketing mix modelling in Nigeria: what two years of sales data can tell you",
    href: "/writing",
  },
  {
    id: "one-campaign-400-versions",
    layout: "card",
    visual: { kind: "mosaic" },
    category: "Marketing",
    readTime: "7 min read",
    title:
      "One campaign, 400 versions: scaling creative with AI without losing the brand",
    href: "/writing",
  },
  {
    id: "attribution-after-cookies",
    layout: "row",
    category: "Measurement",
    date: "Nov 2026",
    title: "Attribution after cookies: a working setup for Nigerian advertisers",
    readTime: "8 min",
    thumb: "/images/writing/row-attribution.jpg",
    href: "/writing",
  },
  {
    id: "rebuild-a-bank-process",
    layout: "row",
    category: "Operations",
    date: "Nov 2026",
    title: "What it takes to rebuild a bank process around AI",
    readTime: "10 min",
    thumb: "/images/writing/row-bank-process.jpg",
    href: "/writing",
  },
  {
    id: "agencies-selling-ai",
    layout: "row",
    category: "For agencies",
    date: "Oct 2026",
    title: "How agencies can sell AI to clients without selling hype",
    readTime: "6 min",
    thumb: "/images/writing/row-agency-team.jpg",
    href: "/writing",
  },
];
