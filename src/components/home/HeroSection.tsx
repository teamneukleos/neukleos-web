import Link from "next/link";
import AgentCard, { type Agent } from "./AgentCard";
import HeroBackground from "./HeroBackground";

// Provisional routes, as in the navbar. Confirm before launch.
const PRIMARY_CTA_HREF = "/contact";
const SECONDARY_CTA_HREF = "/work";

// Desktop placement: one card per background column, alternating low/high.
const AGENTS: { agent: Agent; desktopClassName: string }[] = [
  {
    desktopClassName: "xl:left-[1.944vw] xl:top-[340px]",
    agent: {
      name: "Sunny",
      role: "team mini",
      subtitle: "sunny@agents.yourcompany.com",
      timestamp: "now",
      message:
        "Prototype v4 is printed. Feedback from 18 testers is summarised and the spec is updated for engineering.",
      actions: ["Open the spec", "Feedback"],
      avatarSrc: "/images/home/agent-1.png",
      accent: "bg-[#0C0C10D9] [background-image:radial-gradient(ellipse_90%_70%_at_0%_0%,#F5C51833_0%,#F5C51800_60%)]",
    },
  },
  {
    desktopClassName: "xl:left-[26.944vw] xl:top-[120px]",
    agent: {
      name: "Claude Duet",
      role: "overnight",
      subtitle: "Watched the claims queue",
      timestamp: "6:40",
      message:
        "412 claims processed while you slept. 23 need a person, ranked by value. Systems stayed green all night.",
      actions: ["Review the 23", "Morning brief"],
      avatarSrc: "/images/home/agent-2.png",
      accent: "bg-[#0C0C10D9] [background-image:radial-gradient(ellipse_90%_70%_at_0%_0%,#D9775738_0%,#D9775700_60%)]",
    },
  },
  {
    desktopClassName: "xl:left-[51.944vw] xl:top-[356px]",
    agent: {
      name: "Jojo",
      role: "your dot",
      subtitle: "Running your ad tests",
      timestamp: "now",
      message:
        "Version 212 is winning, click-through up 38% since 9am. Budget moved off the two weakest ads.",
      actions: ["Scale it", "All versions"],
      avatarSrc: "/images/home/agent-3.png",
      accent: "bg-[#0C0C10D9] [background-image:radial-gradient(ellipse_90%_70%_at_0%_0%,#FF6FB533_0%,#FF6FB500_60%)]",
    },
  },
  {
    desktopClassName: "xl:left-[76.944vw] xl:top-[108px]",
    agent: {
      name: "Reel",
      role: "Grok Bot",
      subtitle: "Studio teammate",
      timestamp: "1:52pm",
      message:
        "Storyboard rendered in 3D. Three camera paths are ready for the client walkthrough at 2pm.",
      actions: ["Send to client", "Preview"],
      avatarSrc: "/images/home/agent-4.svg",
      accent: "bg-[#0C0C10D9] [background-image:radial-gradient(ellipse_90%_70%_at_0%_0%,#1A7CF538_0%,#1A7CF500_60%)]",
    },
  },
];


export default function HeroSection() {
  return (
    // Shared background canvas: the navbar is overlaid on top of this section
    // (see app/page.tsx), so the photography runs behind it from the very top.
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[900px] w-full overflow-hidden bg-black text-white xl:h-[1040px]"
    >
      <HeroBackground />

      {/* Gradient: heavy overall on small screens, bottom 55% on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-[linear-gradient(180deg,#000000A6_0%,#00000000_14%,#00000000_48%,#000000D9_68%,#000000_90%)]"
      />

      {/* Flows as a column on mobile/tablet; on desktop each block is
          positioned against the section instead. */}
      <div className="relative z-20 flex flex-col gap-12 px-4 pb-12 pt-32 sm:px-6 xl:static xl:h-full xl:p-0">
        <div className="xl:absolute xl:bottom-[72px] xl:left-14 xl:z-30 xl:w-[1328px] xl:max-w-[calc(100%-112px)]">
          <h1
            id="hero-heading"
            className="max-w-[1328px] text-[40px] font-[450] leading-[1.06] tracking-[-0.05em] text-white sm:text-[52px] xl:text-[92px] xl:leading-[88px]"
          >
            Digital transformation,
            <br />
            measured in growth.
          </h1>
          <p className="mt-7 max-w-[640px] text-[15px] leading-[1.55] text-[#F5F5F7D1] xl:text-[21px] xl:leading-[31px]">
            We build AI into your products, operations, creative and performance
            marketing, then show you every week what it adds to revenue, speed
            and customers who come back.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={PRIMARY_CTA_HREF}
              className="inline-flex h-[50px] items-center justify-center rounded-lg bg-[#F5F5F7] px-[26px] text-[16px] font-medium leading-5 text-black transition-colors"
            >
              Start a transformation
            </Link>
            <Link
              href={SECONDARY_CTA_HREF}
              className="inline-flex h-[50px] items-center justify-center rounded-lg border border-[#FFFFFF66] px-[26px] text-[16px] font-medium leading-5 text-[#F5F5F7] transition-colors hover:bg-white/10"
            >
              See the work
            </Link>
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 xl:pointer-events-none xl:absolute xl:inset-0 xl:z-20 xl:block">
          {AGENTS.map(({ agent, desktopClassName }) => (
            <li
              key={agent.name}
              className={`mx-auto w-full max-w-sm md:max-w-none xl:pointer-events-auto xl:absolute xl:flex xl:w-[312px] xl:justify-center ${desktopClassName}`}
            >
              <div className="w-full xl:w-[312px] xl:max-w-full">
                <AgentCard agent={agent} />
              </div>
            </li>
          ))}
        </ul>

        <aside className="max-w-[280px] xl:absolute xl:bottom-[76px] xl:right-14 xl:z-30 xl:w-[280px]">
          <p className="mb-1 text-[13px] leading-[19px] text-[#F5F5F7]">
            Inside the work
          </p>
          <p className="text-[13px] leading-[19px] text-[#F5F5F799]">
            A product team, an infrastructure lead, a creator studio and a 3D
            designer, each working beside an AI agent: a Google mini, Claude
            Duet, a dot and Grok Bot. Screens are illustrative.
          </p>
        </aside>
      </div>
    </section>
  );
}
