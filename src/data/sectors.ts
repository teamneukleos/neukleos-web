export type SectorLegendItem = {
  label: string;
  description: string;
  color: string;
};

export type SectorMetric = {
  value: string;
  description: string;
};

export type SectorDeliverable = {
  category: string;
  description: string;
};

export type SectorProof = {
  value: string;
  description: string;
  linkText?: string;
  href?: string;
};

export type Sector = {
  id: string;
  title: string;
  tileDescription: string;
  image: string;
  imagePosition: string;
  headline: string;
  context: string;
  diagram: string;
  legendHeight: number;
  metricsHeight: number;
  callouts: [{ avatar: string; name: string; role: string; note: string }, { avatar: string; name: string; role: string; note: string }];
  legend: SectorLegendItem[];
  metrics: [SectorMetric, SectorMetric, SectorMetric];
  deliverables: SectorDeliverable[];
  proof: [SectorProof, SectorProof];
};

export const SECTORS: Sector[] = [
  {
    id: "banking",
    title: "Banking and fintech",
    tileDescription: "Customer acquisition, onboarding and faster claims",
    image: "/images/sectors/banking.jpg",
    imagePosition: "50% 30%",
    headline: "More customers who sign up, fund and stay",
    context: "Acquisition is expensive when half the leads never open an account and claims take days. We fix both sides: better targeting at the top, faster operations underneath.",
    diagram: "/images/sectors/banking-diagram.svg",
    legendHeight: 120,
    metricsHeight: 111,
    callouts: [
      { avatar: "/images/sectors/icons/duet.png", name: "Duet", role: "KYC reviewer", note: "3,180 documents checked today" },
      { avatar: "/images/sectors/icons/jojo.png", name: "Jojo", role: "sign-up follow-up", note: "640 stalled sign-ups nudged since 9am" },
    ],
    legend: [
      { label: "Reach", description: "Campaigns on Meta, Google and TikTok", color: "#C9CAD0" },
      { label: "Where they stall", description: "Onboarding and KYC checks", color: "#F2161F" },
      { label: "AI in onboarding", description: "Documents checked, follow-ups sent in minutes", color: "#45AA3F" },
      { label: "Funded accounts", description: "Active customers, reported weekly", color: "#2F70D0" },
    ],
    metrics: [
      { value: "40 sec", description: "to read and check a claim" },
      { value: "82%", description: "resolved without a hand-off" },
      { value: "4 hrs", description: "down from 3 days" },
    ],
    deliverables: [
      { category: "Targeted acquisition", description: "First-party audiences and creative tested every week against funded accounts, not clicks." },
      { category: "Onboarding that finishes", description: "KYC documents read and checked in minutes, with WhatsApp nudges for drop-offs." },
      { category: "Claims and disputes on AI", description: "Requests read, checked against policy and resolved same day, exceptions to your team." },
      { category: "Customer portals and apps", description: "Account and card experiences built with AI support inside." },
    ],
    proof: [
      { value: "3.4x", description: "more digital banking product leads", linkText: "Union Bank case", href: "/work/union-bank" },
      { value: "3D + film", description: "launch for a new debit card", linkText: "Read the story", href: "/work/union-bank" },
    ],
  },
  {
    id: "education",
    title: "Education",
    tileDescription: "Full-funnel admissions and family engagement",
    image: "/images/sectors/education.jpg",
    imagePosition: "50% 40%",
    headline: "Fuller classes, every admissions season",
    context: "Parents research for months and ask the same twenty questions before they book a tour. We run the campaigns that bring them in and the AI that answers them at 10pm.",
    diagram: "/images/sectors/education-diagram.svg",
    legendHeight: 138,
    metricsHeight: 111,
    callouts: [
      { avatar: "/images/sectors/icons/sunny.png", name: "Sunny", role: "admissions desk", note: "212 parent enquiries answered overnight" },
      { avatar: "/images/sectors/icons/alfred.png", name: "Alfred", role: "tour scheduler", note: "48 campus tours booked this week" },
    ],
    legend: [
      { label: "Enquiries", description: "Parents ask on WhatsApp, the website and Instagram", color: "#C9CAD0" },
      { label: "AI admissions desk", description: "Answers, tours booked and fees sent in minutes", color: "#45AA3F" },
      { label: "Before deadlines", description: "Reminders that keep families moving", color: "#2F70D0" },
      { label: "Enrolments", description: "Applications rising through the season", color: "#F2161F" },
    ],
    metrics: [
      { value: "24/7", description: "parent questions answered" },
      { value: "3x", description: "more tours booked from enquiries" },
      { value: "60 sec", description: "from enquiry to tour slot" },
    ],
    deliverables: [
      { category: "Full-funnel admissions", description: "Campaigns by year group, location and term, measured against enrolled students." },
      { category: "24/7 admissions assistant", description: "Answers fees, curriculum and transport questions on WhatsApp and books school tours." },
      { category: "Parent and student portals", description: "Updates, fee payment and communication in one place families actually use." },
      { category: "Open-day and campus films", description: "Video and interactive tours made by our studio." },
    ],
    proof: [
      { value: "+62%", description: "qualified admissions enquiries", linkText: "Greensprings case", href: "/work/greensprings-school" },
      { value: "4 terms", description: "running on one attribution model", linkText: "Talk to us", href: "/contact" },
    ],
  },
  {
    id: "fmcg",
    title: "FMCG and retail",
    tileDescription: "Brand demand, youth culture and retail pull-through",
    image: "/images/sectors/fmcg.jpg",
    imagePosition: "50% 35%",
    headline: "Demand that turns into sales on the shelf",
    context: "Awareness is easy to buy; proof at the till is harder. We connect creative, creators, media and trade orders so marketing shows up in weekly sell-out.",
    diagram: "/images/sectors/fmcg-diagram.svg",
    legendHeight: 102,
    metricsHeight: 111,
    callouts: [
      { avatar: "/images/sectors/icons/cog.png", name: "Cog", role: "budget mover", note: "₦4.2m moved to the best two ads" },
      { avatar: "/images/sectors/icons/scout.png", name: "Scout", role: "store watcher", note: "17 slow stores flagged early" },
    ],
    legend: [
      { label: "Channels", description: "Meta, TikTok, Google and WhatsApp", color: "#C9CAD0" },
      { label: "Mix model", description: "AI moves budget to what sells, every week", color: "#2F70D0" },
      { label: "Slow stores", description: "Flagged early, before stock sits", color: "#F2161F" },
      { label: "Sell-through", description: "Rising, store by store", color: "#45AA3F" },
    ],
    metrics: [
      { value: "100s", description: "of ad variants tested per launch" },
      { value: "+27%", description: "return on media spend" },
      { value: "48 hrs", description: "from brief to creator videos" },
    ],
    deliverables: [
      { category: "Creative and creator scale", description: "Hundreds of ad variants plus Woosh creators in every city, tied to codes and links." },
      { category: "Media mix modelling", description: "Two years of sales read to move spend between TV, outdoor, radio and digital." },
      { category: "Retail and distributor ordering", description: "WhatsApp ordering and stock updates for traders and field reps." },
      { category: "AR, 3D and experiences", description: "Try-ons, games and campus activations from our D&AD-winning studio." },
    ],
    proof: [
      { value: "+47%", description: "qualified purchase intent", linkText: "Haier Thermocool", href: "/work/haier-thermocool" },
      { value: "4.8m", description: "engagements, online and on campus", linkText: "Supa Komando", href: "/work/supa-komando" },
    ],
  },
  {
    id: "real-estate",
    title: "Real estate",
    tileDescription: "Mixta",
    image: "/images/sectors/real-estate.jpg",
    imagePosition: "30% 40%",
    headline: "From interested to inspected to sold",
    context: "Property leads go cold in hours while sales teams chase unqualified enquiries. We qualify buyers automatically, book site visits and follow up across months-long decisions.",
    diagram: "/images/sectors/real-estate-diagram.svg",
    legendHeight: 120,
    metricsHeight: 111,
    callouts: [
      { avatar: "/images/sectors/icons/duet.png", name: "Duet", role: "lead qualifier", note: "380 leads qualified, 61 ready to buy" },
      { avatar: "/images/sectors/icons/felipe.png", name: "Felipe", role: "inspection booker", note: "44 site visits booked into Salesforce" },
    ],
    legend: [
      { label: "Enquiries", description: "Instagram, Google and WhatsApp", color: "#C9CAD0" },
      { label: "AI qualifies", description: "Budget and timing checked, inspections booked", color: "#2F70D0" },
      { label: "Ready buyers first", description: "Sales calls the people closest to buying", color: "#45AA3F" },
      { label: "Units sold", description: "Tracked phase by phase", color: "#F2161F" },
    ],
    metrics: [
      { value: "2 min", description: "from enquiry to qualified viewing" },
      { value: "4x", description: "more inspections per 100 leads" },
      { value: "0", description: "diaspora buyers lost to time zones" },
    ],
    deliverables: [
      { category: "Buyer acquisition", description: "Campaigns built for Lagos, Abuja and diaspora buyers, scored by readiness to buy." },
      { category: "Instant WhatsApp qualification", description: "Budget, timeline and unit type checked in a chat, and an inspection booked into calendars." },
      { category: "3D walkthroughs and launches", description: "Interactive renders and launch films before the show flat is finished." },
      { category: "Buyer and investor portals", description: "Payment schedules, construction updates and documents in one place." },
    ],
    proof: [
      { value: "Mixta", description: "bringing buyers to new homes and communities", linkText: "See the work", href: "/work/mixta" },
      { value: "Inspections", description: "booked automatically on WhatsApp", linkText: "Book an audit", href: "/contact" },
    ],
  },
  {
    id: "agencies",
    title: "Agencies",
    tileDescription: "AI capacity, creative scale and white-label delivery",
    image: "/images/sectors/agencies.jpg",
    imagePosition: "50% 40%",
    headline: "AI and performance capacity, under your brand",
    context: "Agencies bring us in when clients ask for AI, performance or production they can't staff yet. We work white-label or alongside your team, and the client stays yours.",
    diagram: "/images/sectors/agencies-diagram.svg",
    legendHeight: 102,
    metricsHeight: 93,
    callouts: [
      { avatar: "/images/sectors/icons/scout.png", name: "Reel", role: "production", note: "120 versions cut from one brief" },
      { avatar: "/images/sectors/icons/jojo.png", name: "Jojo", role: "test runner", note: "Budget moved to the 6 winning versions" },
    ],
    legend: [
      { label: "One brief", description: "From your team, in your format", color: "#C9CAD0" },
      { label: "AI production", description: "Scripts, cut-downs and versions drafted", color: "#2F70D0" },
      { label: "Your approval", description: "Nothing goes out without your sign-off", color: "#F2161F" },
      { label: "Winners scaled", description: "The versions that sell get the budget", color: "#45AA3F" },
    ],
    metrics: [
      { value: "2 weeks → 2 days", description: "from brief to first cut" },
      { value: "10x", description: "versions tested per brief" },
      { value: "+44%", description: "margin on production work" },
    ],
    deliverables: [
      { category: "Go-to-market", description: "Pitch support and new-business strategy" },
      { category: "Product and operations", description: "AI built into briefing, production and reporting" },
      { category: "Digital and performance", description: "Media buying and testing, run white-label" },
      { category: "Creative", description: "AR, 3D and AI production from our studio" },
      { category: "Measurement", description: "Client dashboards and mix models under your brand" },
    ],
    proof: [
      { value: "White-label", description: "or co-branded, your choice" },
      { value: "Your client", description: "stays yours, under your contract" },
    ],
  },
  {
    id: "small-businesses",
    title: "Small businesses",
    tileDescription: "One WhatsApp assistant, creative testing and Woosh creators",
    image: "/images/sectors/small-businesses.jpg",
    imagePosition: "50% 30%",
    headline: "Sell more without hiring more",
    context: "In an owner-run business, the owner is the bottleneck. We set up AI that answers customers, takes orders and keeps stock in one sheet, then run simple ads that bring the next order in.",
    diagram: "/images/sectors/small-businesses-diagram.svg",
    legendHeight: 102,
    metricsHeight: 93,
    callouts: [
      { avatar: "/images/sectors/icons/sunny.png", name: "Sunny", role: "order desk", note: "86 WhatsApp orders taken today" },
      { avatar: "/images/sectors/icons/cog.png", name: "Cog", role: "stock keeper", note: "Ankara prints low, reorder sent" },
    ],
    legend: [
      { label: "Orders", description: "Customers message on WhatsApp", color: "#C9CAD0" },
      { label: "AI assistant", description: "Answers, confirms and logs every order", color: "#2F70D0" },
      { label: "One sheet", description: "Orders and stock in one place", color: "#45AA3F" },
      { label: "Low stock", description: "Flagged before you run out", color: "#F2161F" },
    ],
    metrics: [
      { value: "3 hrs → 10 min", description: "a day spent handling orders" },
      { value: "+31%", description: "more repeat orders" },
      { value: "0", description: "orders missed overnight" },
    ],
    deliverables: [
      { category: "Go-to-market", description: "Pricing, offers and a launch plan for a new shop or product" },
      { category: "Product and operations", description: "WhatsApp ordering, invoicing and stock on tools you already use" },
      { category: "Digital and performance", description: "Small, steady ad budgets on Meta and Google" },
      { category: "Creative", description: "Product photos and short videos made with AI" },
      { category: "Measurement", description: "One weekly summary of orders, spend and profit" },
    ],
    proof: [
      { value: "WhatsApp", description: "where most of your orders already arrive" },
      { value: "One sheet", description: "for orders, stock and spend each week" },
    ],
  },
];

export const SECTOR_CAPABILITIES = [
  { title: "AI in operations and service", description: "Faster processes, WhatsApp assistants and fewer hand-offs." },
  { title: "Growth and performance", description: "Media buying, creative testing and attribution tied to sales." },
  { title: "Apps, portals and platforms", description: "Products customers and teams own and use every day." },
  { title: "Creative and content", description: "AR, 3D, film and AI-made versions from our studio." },
  { title: "Woosh creators", description: "12,000+ creators briefed, approved and measured in one place." },
] as const;
