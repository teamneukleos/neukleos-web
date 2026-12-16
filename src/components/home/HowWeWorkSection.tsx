import Image from "next/image";
import Link from "next/link";

// PLACEHOLDER ROUTE: I haven't seen your routes or Navbar, so confirm this.
// Change it here if "Start with an audit" should go somewhere else.
const AUDIT_HREF = "/contact";

const stages = [
  {
    title: "Map the work",
    caption: "Every step timed, the bottleneck found",
  },
  {
    title: "Build AI into your systems",
    caption: "Into WhatsApp, CRM and ERP, nothing ripped out",
  },
  {
    title: "Run it and report it",
    caption: "Results to your leadership every week",
  },
];

const narrative = [
  {
    heading: "We sit with your team",
    body: "We shadow the people doing the work, time every step and find where hours and money leak. You get a map and the three changes worth making first.",
  },
  {
    heading: "Live in your tools, fast",
    body: "AI goes into the systems you already use, with your team on it from day one. No long programmes, no new software to learn.",
  },
  {
    heading: "Results you can hold us to",
    body: "Our engineers stay on site in Lagos or London, train your people and report hours saved, sales and customer satisfaction to your leadership every week.",
  },
];

export default function HowWeWorkSection() {
  return (
    <section className="bg-black">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-24 lg:px-0 lg:pb-10 lg:pt-[140px]">
        {/* Band 1 — Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-normal leading-[1.15] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">How we work</span>
            <span className="block text-[#7A7A80]">
              Inside your operations, not beside them
            </span>
          </h2>
          <Link
            href={AUDIT_HREF}
            className="shrink-0 self-start pb-1 text-[13px] font-normal text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300 sm:self-end"
          >
            Start with an audit
          </Link>
        </div>

        {/* Band 2 — Unified showcase card */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(180deg,#050507_0%,#08090C_100%)]">
          <Image
            src="/images/home/how-we-work.svg"
            alt="Three isometric stages: map the work, build AI into existing systems, then run it and report results"
            width={1200}
            height={470}
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="h-auto w-full"
          />
          <div className="grid grid-cols-1 gap-5 border-t border-white/[0.08] px-6 py-5 sm:grid-cols-3 sm:gap-8 lg:px-8">
            {stages.map((stage) => (
              <div key={stage.title}>
                <h3 className="text-[14px] font-medium text-white">{stage.title}</h3>
                <p className="mt-1.5 text-[12px] text-[#8E8E93]">{stage.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 3 — Narrative row */}
        <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6 lg:mt-10 lg:gap-12">
          {narrative.map((item) => (
            <div key={item.heading}>
              <h3 className="mb-2.5 text-[15px] font-medium text-white sm:text-[16px]">
                {item.heading}
              </h3>
              <p className="max-w-[360px] text-[13px] leading-[1.6] text-[#8E8E93] sm:text-[13.5px]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
