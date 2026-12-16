import Image from "next/image";

const attribution = [
  { color: "#2F70D0", label: "TV", value: "12%" },
  { color: "#8DB3EE", label: "Meta and TikTok", value: "10%" },
  { color: "#45AA3F", label: "Search", value: "8%" },
  { color: "#FFC313", label: "Price and promotions", value: "6%" },
  { color: "#8FD083", label: "Radio", value: "5%" },
  { color: "#6E6F77", label: "Outdoor", value: "3%" },
] as const;

function Annotation({
  title,
  detail,
  colorClass,
  className,
}: {
  title: string;
  detail: string;
  colorClass: string;
  className: string;
}) {
  return (
    <div className={`flex flex-col items-end gap-0.5 text-right ${className}`}>
      <span className={`text-[14px] leading-[18px] ${colorClass}`}>{title}</span>
      <span className="text-[13px] leading-[18px] text-[#9A9BA3]">{detail}</span>
    </div>
  );
}

export default function SalesAttributionSection() {
  return (
    <section aria-labelledby="sales-attribution-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-0 lg:py-[100px]">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2
            id="sales-attribution-heading"
            className="text-3xl font-normal leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[48px] lg:leading-[56px]"
          >
            <span className="block text-[#F5F5F7]">Every naira of sales, explained</span>
            <span className="block text-[#6E6F77]">A drinks brand, two years of weekly data</span>
          </h2>
          <p className="max-w-[340px] pb-2 text-[13px] leading-[18px] text-[#9A9BA3]">
            Most teams are surprised by how much was going to happen anyway.
          </p>
        </div>

        <div className="flex flex-col gap-7 rounded-[24px] border border-[#1C1C21] bg-linear-to-b from-[#0B0B0E] to-[#070708] p-6 sm:p-10">
          <div className="relative flex min-h-[280px] items-center justify-center md:min-h-[560px]">
            <Image
              src="/images/growth/weekly-stacks.svg"
              alt="Isometric stacked-bar chart showing 16 weeks of sales attribution"
              width={1040}
              height={520}
              sizes="(min-width: 1024px) 1040px, 100vw"
              className="h-auto w-full max-w-[1040px]"
            />

            <Annotation
              title="TV campaign"
              detail="weeks 5 to 9 only"
              colorClass="text-[#8DB3EE]"
              className="absolute top-[10%] right-2 hidden md:flex lg:top-[150px] lg:right-10"
            />
            <Annotation
              title="Price promotion"
              detail="a two-week spike, then gone"
              colorClass="text-[#FFC313]"
              className="absolute right-2 bottom-4 hidden md:flex lg:right-[120px] lg:bottom-10"
            />

            <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 md:bottom-6 md:left-6">
              <p className="text-[14px] leading-[18px] text-[#9A9BA3]">Weekly sales, 16 weeks</p>
              <p className="max-w-[320px] text-[26px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7]">
                Each column is a week. Each layer is what drove it.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-8 pt-2 lg:flex-row lg:items-end lg:gap-12">
            <div className="flex w-full flex-col gap-1.5 lg:w-[56%]">
              <p className="text-[96px] leading-[92px] tracking-[-0.05em] text-[#F5F5F7]">56%</p>
              <p className="text-[14px] leading-[18px] text-[#9A9BA3]">
                Base sales. Would happen with no marketing at all
              </p>
            </div>

            <ul className="flex flex-1 flex-col gap-2.5">
              {attribution.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: row.color }}
                    />
                    <span className="text-[15px] leading-5 text-[#F5F5F7]">{row.label}</span>
                  </span>
                  <span className="text-[15px] leading-5 tabular-nums text-[#F5F5F7]">
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
