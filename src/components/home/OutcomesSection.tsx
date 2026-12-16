import OutcomeCard from "./OutcomeCard";

const OUTCOMES = [
  {
    title: "Days of work, done in hours",
    body: "Fewer hand-offs and nothing lost between desks. Your people spend their time on the cases that need them.",
    image: { src: "/images/home/outcomes/workflow-automation.svg", width: 320, height: 228 },
  },
  {
    title: "More sales from every naira",
    body: "Campaigns that learn and scale while they run on Meta, Google and TikTok, with every naira tied to sales.",
    image: { src: "/images/home/outcomes/performance-marketing.svg", width: 320, height: 228 },
  },
  {
    title: "Every customer answered",
    body: "On WhatsApp, Instagram, Messenger and email, at any hour, in their own words. Service people come back for.",
    image: { src: "/images/home/outcomes/customer-support.svg", width: 320, height: 228 },
  },
  {
    title: "Proof, not promises",
    body: "Hours saved, sales and customer satisfaction, reported to your leadership every week.",
    image: { src: "/images/home/outcomes/executive-reporting.svg", width: 320, height: 228 },
  },
];

export default function OutcomesSection() {
  return (
    <section aria-labelledby="outcomes-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-20 lg:px-0 lg:pb-10 lg:pt-[120px]">
        <h2
          id="outcomes-heading"
          className="mb-12 text-3xl font-normal leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[48px] lg:leading-[56px]"
        >
          <span className="block text-white">What changes when we work together</span>
          <span className="block text-[#7A7A80]">and what we report on every week</span>
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map((outcome) => (
            <OutcomeCard key={outcome.title} {...outcome} />
          ))}
        </div>
      </div>
    </section>
  );
}
