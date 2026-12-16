import Link from "next/link";

const ALL_CASE_STUDIES_HREF = "/work";

type WorkMetric = { stat: string; description: string; client: string };

const cases: WorkMetric[] = [
  {
    stat: "3.4x",
    description: "more digital banking product leads",
    client: "Union Bank",
  },
  {
    stat: "+62%",
    description: "qualified admissions enquiries",
    client: "Greensprings School",
  },
  {
    stat: "4.8m",
    description: "engagements, online and on campus",
    client: "Supa Komando",
  },
  {
    stat: "D&AD",
    description: "award-winning creative, now made with AI",
    client: "Neukleos Studio",
  },
];

type WorkSoFarSectionProps = {
  items?: WorkMetric[];
  variant?: "home" | "about";
};


const cellClasses = [
  "sm:pr-8",
  "border-t sm:border-t-0 sm:border-l sm:pl-8 lg:px-8",
  "border-t sm:pr-8 lg:border-t-0 lg:border-l lg:px-8",
  "border-t sm:border-l sm:pl-8 lg:border-t-0",
];

export default function WorkSoFarSection({ items = cases, variant = "home" }: WorkSoFarSectionProps) {
  const about = variant === "about";
  return (
    <section id="work-so-far" className="bg-black">
      <div className={about ? "mx-auto max-w-[1200px] px-6 py-20 lg:px-0 lg:py-[120px]" : "mx-auto max-w-[1200px] px-6 py-20 lg:px-0 lg:py-[120px]"}>
        {/* Band 1 — Header */}
        <div className={about ? "mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-14" : "mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-0"}>
          <h2 className={`font-normal ${about ? "text-3xl leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[48px] lg:leading-[56px]" : "text-3xl leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[48px] lg:leading-[56px]"}`}>
            <span className="block text-white">The work so far</span>
            <span className="block text-[#7A7A80]">
              Across banking, education, FMCG and retail
            </span>
          </h2>
          <Link
            href={ALL_CASE_STUDIES_HREF}
            className="shrink-0 self-start pb-1 text-[13px] font-normal text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300 sm:self-end"
          >
            All case studies
          </Link>
        </div>

        {/* Band 2 — Open four-column metrics grid with a full-width top rule */}
        <div className="grid grid-cols-1 border-t border-white/[0.12] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.client}
              className={`flex flex-col items-start border-white/[0.12] py-7 text-left sm:py-10 lg:pb-4 ${about ? "lg:pt-9" : "lg:pt-9"} ${cellClasses[i]}`}
            >
              <p className={`font-normal leading-[84px] text-white ${about ? "tracking-[-0.045em] text-5xl sm:text-6xl lg:text-[80px]" : "tracking-[-0.045em] text-5xl sm:text-6xl lg:text-[80px]"}`}>
                {item.stat}
              </p>
              <p className="mt-0 max-w-[230px] text-[13px] leading-[22px] text-[#8E8E93] sm:text-[15px]">
                {item.description}
              </p>
              <p className="mt-0 pt-3 text-[12px] font-normal text-[#A3A3A8] sm:text-[14px]">
                {item.client}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
