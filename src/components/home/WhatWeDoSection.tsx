import Image from "next/image";
import Link from "next/link";

const EXPLORE_ALL_HREF = "/what-we-do";

const practices = [
  {
    src: "/images/practices/practice-growth.jpg",
    alt: "Smiling woman holding a green lime against an amber studio backdrop",
    eyebrow: "Growth and performance marketing",
    title: "Launches that learn while they run",
    description:
      "Go-to-market, performance media, testing and attribution, so every naira goes where it sells.",
    position: "object-[45%_30%]",
    span: "",
  },
  {
    src: "/images/practices/practice-creative.jpg",
    alt: "Smiling woman wearing a white VR headset in neon blue and magenta light",
    eyebrow: "Creative technology and content",
    title: "Work people stop for",
    description:
      "AR, 3D, AI-made content and community from our D&AD-winning studio.",
    position: "object-[30%_30%]",
    span: "",
  },
  {
    src: "/images/practices/practice-product.jpg",
    alt: "Woman with braided hair working at a wooden desk with a dashboard on the monitor",
    eyebrow: "Products and platforms",
    title: "Platforms you own, not rent",
    description:
      "Apps, portals, marketplaces and membership products, built and run for you. Woosh and Studio are ours.",
    position: "object-[62%_40%]",
    span: "md:col-span-2 lg:col-span-1",
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="bg-black">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 lg:px-0 lg:pb-[140px] lg:pt-[60px]">
        {/* Band 1 — Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-normal leading-[1.15] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">What we do</span>
            <span className="block text-[#7A7A80]">
              Four practices, one team
            </span>
          </h2>
          <Link
            href={EXPLORE_ALL_HREF}
            className="shrink-0 self-start pb-1 text-[13px] font-normal text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300 sm:self-end"
          >
            Explore all
          </Link>
        </div>

        {/* Band 2 — Featured card */}
        <article className="relative flex min-h-[500px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-10 lg:h-[620px] lg:p-14">
          <Image
            src="/images/practices/practice-core.jpg"
            alt="Team in a technology operations room reviewing printed charts while a colleague points at an analytics dashboard"
            fill
            priority
            sizes="(min-width: 1380px) 1316px, 100vw"
            className="object-cover object-[50%_40%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.82) 48%, rgba(0,0,0,0.10) 85%)",
            }}
          />

          <div className="relative z-10 max-w-[680px]">
            <p className="mb-3 text-[13px] font-normal text-[#A3A3A8]">
              AI and digital transformation · Our core
            </p>
            <h3 className="max-w-[820px] text-[32px] font-normal leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[48px]">
              Operations that run faster, cost less and never lose a customer
            </h3>
            <p className="mt-4 max-w-[620px] text-[16px] leading-[1.6] text-[#D4D4D8]">
              We find the slow, manual steps in sales, service and finance and
              put AI agents on them. Fewer hand-offs, answers in minutes, every
              decision on record. A WhatsApp assistant for one trader or a full
              rebuild for a bank.
            </p>
          </div>
        </article>

        {/* Band 3 — Practice cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {practices.map((p) => (
            <article
              key={p.title}
              className={`relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-7 lg:h-[560px] lg:p-8 ${p.span}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 440px, (min-width: 768px) 50vw, 100vw"
                className={`object-cover ${p.position}`}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 35%, rgba(0,0,0,0.85) 100%)",
                }}
              />

              <div className="relative z-10">
                <p className="mb-2 text-[11.5px] font-normal text-[#A3A3A8]">
                  {p.eyebrow}
                </p>
                <h3 className="text-[20px] font-normal leading-[1.22] tracking-[-0.015em] text-white lg:text-[22px]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.5] text-[#98989E] sm:text-[13px]">
                  {p.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
