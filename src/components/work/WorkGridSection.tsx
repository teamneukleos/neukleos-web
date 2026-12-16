import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES, CASE_STUDY_SLUGS } from "@/data/caseStudies";
import { type WorkCategory } from "./WorkHeaderAndTabs";

const auditEmail = "mailto:we@neukleos.com?subject=Book%20a%20free%20audit";

const caseStudies = CASE_STUDY_SLUGS.filter((slug) => slug !== "union-bank").map(
  (slug) => CASE_STUDIES[slug],
);

function CaseStudyCard({
  study,
}: {
  study: (typeof caseStudies)[number];
}) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex cursor-pointer flex-col text-left"
    >
      <div className="relative aspect-[1.22/1] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]">
        <Image
          src={study.heroImage}
          alt={study.heroImageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[11.5px] font-normal text-[#7A7A80]">
            {study.client} · {study.category}
          </p>
          <h3 className="max-w-[380px] text-[17px] font-normal leading-[1.3] tracking-[-0.01em] text-white transition group-hover:text-neutral-300 sm:text-[18px]">
            {study.title}
          </h3>
        </div>
        {study.metrics[0] && (
          <div className="shrink-0 text-right">
            <p className="text-[22px] font-normal leading-none tracking-[-0.02em] text-white sm:text-[24px]">
              {study.metrics[0].value}
            </p>
            <p className="mt-1.5 text-[11px] text-[#7A7A80]">{study.metrics[0].label}</p>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function WorkGridSection({ activeCategory }: { activeCategory: WorkCategory }) {
  const visibleCases = caseStudies.filter(
    (study) => activeCategory === "All work" || study.filters.includes(activeCategory),
  );

  return (
    <section
      aria-label={`${activeCategory} case studies`}
      className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 pb-24 md:grid-cols-2 md:gap-y-12 lg:mt-16 lg:pb-32"
      aria-live="polite"
    >
      {visibleCases.map((study) => (
        <CaseStudyCard key={study.client} study={study} />
      ))}

      <article className="flex aspect-auto min-h-[280px] w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-7 text-left sm:p-10 md:aspect-[1.22/1] md:min-h-0 lg:p-12">
        <div>
          <p className="mb-3 text-[12px] font-normal text-[#7A7A80]">Your business</p>
          <h3 className="max-w-[360px] text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-white sm:text-3xl lg:text-[32px]">
            <span className="block">The next number on this page</span>
            <span className="block">could be yours</span>
          </h3>
        </div>
        <a
          href={auditEmail}
          className="mt-8 inline-flex self-start rounded-[6px] bg-white px-5 py-3 text-[13px] font-medium text-[#0A0A0A] transition hover:bg-neutral-200"
        >
          Book a free audit
        </a>
      </article>
    </section>
  );
}
