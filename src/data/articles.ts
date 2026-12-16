export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string };

export type Article = {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  author?: { name: string; role: string; avatar?: string };
  bodySections: ArticleBlock[];
  pullQuote?: string;
  relatedSlugs: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "half-your-sales-would-happen-anyway",
    category: "Measurement",
    readTime: "8 min read",
    title: "Half your sales would happen anyway. Here’s how to find the other half",
    subtitle: "A plain guide to marketing mix models: what they measure, what they miss, and how to use one to plan next quarter’s budget.",
    author: { name: "Tolu Bankole", role: "Head of Measurement", avatar: "/images/writing/author-tolu.jpg" },
    bodySections: [
      { type: "paragraph", text: "Ask a marketing team what drove last quarter’s sales and you’ll get a confident answer for every channel. Add those answers up and they come to well over 100%. Everyone is taking credit for the same customer." },
      { type: "paragraph", text: "A marketing mix model fixes that by working backwards from sales. It looks at two or three years of weekly numbers, alongside what you spent, what you charged and what the weather did, and works out how much each one moved the line." },
      { type: "heading", text: "What the model tells you" },
      { type: "paragraph", text: "The first thing it shows is the base: sales you’d make if every ad stopped tomorrow. For most of the brands we work with it sits between 50% and 65%. That isn’t bad news. It means the money you do spend can be judged against a fair starting point." },
      { type: "paragraph", text: "The second thing is the curve. Every channel stops paying back at some point. The model finds that point, so you can move money before it gets there instead of finding out in the year-end review." },
    ],
    pullQuote: "The question is never “does TV work?” It’s “what does the next ₦10m on TV buy, compared with the next ₦10m anywhere else?”",
    relatedSlugs: ["attribution-says-meta-model-says-tv", "three-ad-versions-is-not-a-test", "claims-queue-cleared-itself-by-lunch"],
  },
  {
    slug: "claims-queue-cleared-itself-by-lunch", category: "Operations", readTime: "6 min read",
    title: "The claims queue that cleared itself by lunch", subtitle: "How to rebuild a claims process around AI, step by step, and what to watch for.",
    bodySections: [], relatedSlugs: ["start-with-the-process-everyone-complains-about", "why-we-stopped-selling-campaigns", "half-your-sales-would-happen-anyway"],
  },
  {
    slug: "three-ad-versions-is-not-a-test", category: "Marketing", readTime: "5 min read",
    title: "Three ad versions is not a test", subtitle: "How many variants you need before the results mean anything.",
    bodySections: [], relatedSlugs: ["ai-made-400-ads-people-picked-12", "attribution-says-meta-model-says-tv", "half-your-sales-would-happen-anyway"],
  },
  {
    slug: "start-with-the-process-everyone-complains-about", category: "Operations", readTime: "4 min read",
    title: "Start with the process everyone complains about", subtitle: "Choosing the first thing to rebuild, and why it is rarely the obvious one.",
    bodySections: [], relatedSlugs: ["claims-queue-cleared-itself-by-lunch", "why-we-stopped-selling-campaigns", "half-your-sales-would-happen-anyway"],
  },
  {
    slug: "ai-made-400-ads-people-picked-12", category: "Creative", readTime: "7 min read",
    title: "AI made 400 ads. People picked the 12 that ran", subtitle: "Where taste still matters in a studio that uses AI every day.",
    bodySections: [], relatedSlugs: ["three-ad-versions-is-not-a-test", "why-we-stopped-selling-campaigns", "half-your-sales-would-happen-anyway"],
  },
  {
    slug: "attribution-says-meta-model-says-tv", category: "Measurement", readTime: "9 min read",
    title: "Attribution says Meta. The model says TV. Who’s right?", subtitle: "Why the two disagree, and how lift tests settle it.",
    bodySections: [], relatedSlugs: ["half-your-sales-would-happen-anyway", "three-ad-versions-is-not-a-test", "claims-queue-cleared-itself-by-lunch"],
  },
  {
    slug: "why-we-stopped-selling-campaigns", category: "Company", readTime: "5 min read",
    title: "Why we stopped selling campaigns and started fixing companies", subtitle: "A note from our founders on where Neukleos goes next.",
    bodySections: [], relatedSlugs: ["start-with-the-process-everyone-complains-about", "claims-queue-cleared-itself-by-lunch", "half-your-sales-would-happen-anyway"],
  },
];

export const FEATURED_ARTICLE = ARTICLES[0];

export function getArticle(slug: string) {
  return ARTICLES.find((article) => article.slug === slug);
}
