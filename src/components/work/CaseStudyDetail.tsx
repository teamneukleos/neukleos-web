import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES, type CaseStudy } from "@/data/caseStudies";

function NarrativeRow({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: readonly string[];
}) {
  if (paragraphs.length === 0) return null;

  return (
    <section className="grid grid-cols-1 items-start gap-6 py-12 text-left lg:grid-cols-[0.75fr_1.4fr] lg:gap-12 lg:py-16">
      <h2 className="text-[18px] font-normal text-white sm:text-[20px]">{title}</h2>
      <div className="max-w-[680px] space-y-5 text-[14.5px] leading-[1.65] text-[#A3A3A8] sm:text-[15.5px]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const nextStudy = CASE_STUDIES[study.nextCaseSlug];

  return (
    <div className="mx-auto max-w-[1380px] px-6 text-white lg:px-8">
      <header className="pt-12 pb-10 text-left lg:pt-16 lg:pb-12">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center text-[12px] font-normal">
          <Link href="/work" className="text-[#7A7A80] transition hover:text-white">
            Work
          </Link>
          <span aria-hidden="true" className="mx-2 text-[#52525B]">
            /
          </span>
          <span aria-current="page" className="text-[#A3A3A8]">
            {study.client === "Union Bank of Nigeria" ? "Union Bank" : study.client}
          </span>
        </nav>
        <h1 className="max-w-[820px] text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
          {study.headlineLines ? (
            study.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))
          ) : (
            study.title
          )}
        </h1>
      </header>

      <section
        aria-label="Case study details"
        className="grid grid-cols-2 gap-6 border-t border-white/[0.1] pt-6 pb-8 text-left lg:grid-cols-4"
      >
        {[
          { label: "Client", value: study.client },
          { label: "Practice", value: study.practice },
          { label: "Services", value: study.services },
          { label: "Category", value: study.category },
        ].map((item) => (
          <div key={item.label}>
            <p className="mb-1.5 text-[11.5px] font-normal text-[#7A7A80]">{item.label}</p>
            <p className="text-[13px] font-normal text-white/90">{item.value || "—"}</p>
          </div>
        ))}
      </section>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#009EE3] sm:aspect-[1.85/1]">
        <Image
          src={study.heroImage}
          alt={study.heroImageAlt}
          fill
          priority
          sizes="(min-width: 1380px) 1316px, 100vw"
          className="object-cover object-center"
        />
      </div>

      {study.metrics.length > 0 && (
        <section
          aria-label="Outcomes and impact"
          className="grid grid-cols-1 divide-y divide-white/[0.1] py-12 text-left md:grid-cols-3 md:divide-x md:divide-y-0 lg:py-16"
        >
          {study.metrics.map((metric, index) => (
            <div
              key={`${metric.value}-${metric.label}`}
              className={`py-6 md:px-10 md:py-2 ${index === 0 ? "md:pl-0" : ""} ${
                index === study.metrics.length - 1 ? "md:pr-0" : ""
              }`}
            >
              <p className="text-4xl font-normal leading-none tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
                {metric.value}
              </p>
              <p className="mt-3.5 max-w-[260px] text-[12.5px] leading-[1.45] text-[#7A7A80]">
                {metric.label}
              </p>
            </div>
          ))}
        </section>
      )}

      {(study.problemParagraphs.length > 0 || study.solutionParagraphs.length > 0) && (
        <div className="divide-y divide-white/[0.1] border-t border-white/[0.1]">
          <NarrativeRow title="The problem" paragraphs={study.problemParagraphs} />
          <NarrativeRow title="What we did" paragraphs={study.solutionParagraphs} />
        </div>
      )}

      <section className="border-t border-white/[0.1] py-14 text-left lg:py-20">
        <Link
          href={`/work/${nextStudy.slug}`}
          className="group grid grid-cols-1 items-center gap-8 text-left lg:grid-cols-[1.15fr_1fr] lg:gap-12"
        >
          <div>
            <p className="mb-3 text-[12px] font-normal text-[#7A7A80]">Next case</p>
            <h3 className="max-w-[460px] text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-white transition group-hover:text-neutral-300 sm:text-3xl lg:text-[36px]">
              {nextStudy.title}
            </h3>
            <p className="mt-4 text-[12px] font-normal text-[#7A7A80]">
              {nextStudy.client} · {nextStudy.category}
            </p>
          </div>

          <div className="relative aspect-[1.45/1] w-full max-w-[480px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215] lg:ml-auto">
            <Image
              src={nextStudy.heroImage}
              alt={`${nextStudy.client} case study preview`}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      </section>
    </div>
  );
}
