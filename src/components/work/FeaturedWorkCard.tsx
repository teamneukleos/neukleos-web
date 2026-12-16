import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES } from "@/data/caseStudies";

const readCaseClassName =
  "mt-7 inline-block text-[12.5px] font-normal text-white underline underline-offset-4 decoration-white/60 transition hover:text-neutral-300";

export default function FeaturedWorkCard() {
  const study = CASE_STUDIES["union-bank"];
  const [primaryHighlight, secondaryHighlight] = study.workHighlights ?? [];

  return (
    <section
      aria-labelledby="union-bank-heading"
      className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12"
    >
      <div className="relative aspect-[1.2/1] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#009EE3]">
        <Image
          src={study.heroImage}
          alt={study.heroImageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="flex flex-col justify-between py-2 text-left">
        <div>
          <p className="mb-3 text-[12px] font-normal text-[#8E8E93]">
            Union Bank · Marketing
          </p>
          <h2
            id="union-bank-heading"
            className="max-w-[440px] text-2xl font-normal leading-[1.14] tracking-[-0.02em] text-white sm:text-3xl lg:text-[36px]"
          >
            <span className="block">Digital banking campaigns</span>
            <span className="block">that found the right</span>
            <span className="block">customers</span>
          </h2>
          <p className="mt-4 max-w-[440px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
            {study.summary}
          </p>
        </div>

        <div className="mt-10 border-t border-white/[0.1] pt-6">
          <div className="grid grid-cols-2 gap-6 divide-x divide-white/[0.1]">
            <div className="pr-4">
              <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[28px]">
                {primaryHighlight?.value}
              </p>
              <p className="mt-1 text-[11.5px] text-[#7A7A80]">{primaryHighlight?.label}</p>
            </div>
            <div className="pl-6">
              <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[28px]">
                {secondaryHighlight?.value}
              </p>
              <p className="mt-1 text-[11.5px] text-[#7A7A80]">
                {secondaryHighlight?.label}
              </p>
            </div>
          </div>
          <Link href={`/work/${study.slug}`} className={readCaseClassName}>
            Read the case
          </Link>
        </div>
      </div>
    </section>
  );
}
