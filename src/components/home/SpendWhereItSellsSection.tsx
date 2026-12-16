import Image from "next/image";

const kpis = [
  { value: "+27%", label: "return on media spend" },
  { value: "₦420m", label: "in sales traced to one campaign" },
  { value: "400", label: "ad versions tested, best ones scaled" },
  { value: "Same budget", label: "no extra spend, just spent better" },
];

// Per-cell dividers (instead of divide-x / divide-y) so the lines stay correct
// at every breakpoint: 1 col (mobile), 2 cols (sm), 4 cols (lg).
const kpiBorders = [
  "",
  "border-t sm:border-t-0 sm:border-l",
  "border-t lg:border-t-0 lg:border-l",
  "border-t sm:border-l lg:border-t-0",
];

export default function SpendWhereItSellsSection() {
  return (
    <section className="bg-black">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 lg:px-0 lg:pb-[100px]">
        {/* Band 1 — Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">Spend where it sells.</span>
            <span className="block max-w-[820px] text-[#7A7A80]">
              Where a media budget goes once you can see what sells
            </span>
          </h2>
          <span className="shrink-0 self-start pb-1 text-[13px] font-normal text-[#A3A3A8] underline decoration-white/30 underline-offset-4 md:self-end">
            Illustrative example
          </span>
        </div>

        {/* Band 2 — Before / After */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
            {/* Before */}
            <div className="flex h-full flex-col items-start text-left">
              <p className="mb-2 text-[13px] font-normal text-[#737373]">
                Before
              </p>
              <h3 className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
                Budget by habit
              </h3>
              <p className="mt-3 max-w-[340px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
                Most of the money on TV, radio and billboards because that is
                what was done last year. Sales flat.
              </p>
            </div>

            {/* After */}
            <div className="flex h-full flex-col items-start text-left lg:items-end lg:text-right">
              <p className="mb-2 text-[13px] font-normal text-[#737373]">
                After
              </p>
              <h3 className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
                Budget by the model
              </h3>
              <p className="mt-3 max-w-[350px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
                A mix model reads two years of sales and moves money to what
                drives them. Sales climb with every shift.
              </p>
            </div>
          </div>
          <Image
            src="/images/home/budget-comparison.svg"
            alt="Two isometric media budget charts comparing budget by habit with budget guided by a marketing mix model"
            width={1200}
            height={330}
            className="mt-8 h-auto w-full"
            sizes="(min-width: 1200px) 1200px, 100vw"
          />
        </div>

        {/* Band 3 — KPIs */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0D]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((kpi, i) => (
              <div
                key={kpi.value}
                className={`border-white/[0.08] px-7 py-7 text-left lg:px-8 lg:py-8 ${kpiBorders[i]}`}
              >
                <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl lg:text-[32px]">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[13px] leading-[1.5] text-[#7A7A80]">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
