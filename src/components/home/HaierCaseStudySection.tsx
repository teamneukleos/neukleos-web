import Image from "next/image";
import Link from "next/link";

// Provisional route, like the rest of the site's links. Confirm before launch.
const CASE_STUDY_HREF = "/work/haier-thermocool";

const METRICS = [
  { value: "+47%", label: "qualified purchase intent" },
  { value: "Retail", label: "growth across Nigeria" },
];

export default function HaierCaseStudySection() {
  return (
    <section
      aria-labelledby="haier-heading"
      className="relative flex h-[720px] min-h-[640px] w-full flex-col justify-end overflow-hidden bg-black lg:h-[860px]"
    >
      {/* Asset: 2560×1440 (16:9) recommended, at least 1920 wide. */}
      <Image
        src="/images/case-studies/haier-thermocool.jpg"
        alt="Cheerful woman with curly hair"
        fill
        sizes="100vw"
        className="object-cover object-[42%_25%] md:object-[center_35%]"
      />

      {/* Top fade into the black section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#000000_0%,transparent_22%,transparent_45%,#000000D9_80%,#000000_100%)]"
      />
      {/* Bottom fade: the dark stage for the copy and metrics */}

      {/* Top padding keeps the upper photo (her face) clear of the copy
          when the stacked layouts grow taller than the minimum height. */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-12 pt-[280px] md:pb-14 md:pt-[300px] lg:px-0 lg:pb-20 lg:pt-0">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end lg:gap-12">
          <div className="max-w-[560px] text-left">
            <p className="mb-3 text-[12.5px] font-normal text-[#A3A3A8] md:text-[13px]">
              Case study · Haier Thermocool
            </p>
            <h2
              id="haier-heading"
              className="text-[30px] font-normal leading-[1.15] tracking-[-0.025em] text-white md:text-4xl md:leading-[1.14] lg:text-[44px]"
            >
              Retail demand that turns into
              <br className="hidden md:block" /> purchases
            </h2>
            <Link
              href={CASE_STUDY_HREF}
              className="mt-6 inline-flex items-center justify-center rounded-[6px] bg-white px-5 py-3 text-[13.5px] font-medium text-[#0A0A0A] transition hover:bg-neutral-200"
            >
              Read the story
            </Link>
          </div>

          <div className="grid w-full grid-cols-2 gap-6 border-t border-white/10 pt-2 md:flex md:w-auto md:flex-col md:items-start md:gap-8 md:border-t-0 md:pt-0 lg:shrink-0 lg:flex-row lg:items-end lg:gap-14 lg:pb-1">
            {METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="text-[36px] font-normal leading-none tracking-[-0.03em] text-white md:text-5xl lg:text-[52px]">
                  {metric.value}
                </p>
                <p className="mt-2.5 text-[12px] font-normal text-[#A3A3A8] md:text-[12.5px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
