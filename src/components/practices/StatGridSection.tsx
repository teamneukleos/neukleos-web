export type StatItem = {
  value: string;
  title: string;
  description: string;
};

type StatGridSectionProps = {
  id: string;
  heading: string;
  subheading: string;
  stats: readonly StatItem[];
};

export default function StatGridSection({
  id,
  heading,
  subheading,
  stats,
}: StatGridSectionProps) {
  return (
    <section aria-labelledby={id} className="bg-black text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-[120px] lg:pt-[120px] lg:pb-[100px]">
        <h2
          id={id}
          className="mb-10 text-3xl font-normal leading-[1.12] tracking-[-0.02em] lg:mb-12 lg:text-[48px] lg:leading-[56px]"
        >
          <span className="block text-[#F5F5F7]">{heading}</span>
          <span className="block text-[#6E6F77]">{subheading}</span>
        </h2>

        <div className="flex flex-col lg:flex-row lg:gap-3.5 lg:border-t lg:border-[#1C1C21]">
          {stats.map((stat, index) => (
            <article
              key={stat.value}
              className={`flex flex-col items-start gap-3 py-7 lg:flex-1 lg:gap-3.5 lg:py-0 lg:pt-9 ${
                index === 0
                  ? "lg:pr-9"
                  : index === 1
                    ? "lg:border-l lg:border-[#1C1C21] lg:px-9"
                    : "lg:border-l lg:border-[#1C1C21] lg:pl-9"
              }`}
            >
              <p className="text-5xl font-normal leading-none tracking-[-0.045em] text-[#F5F5F7] lg:pb-3 lg:text-[128px] lg:leading-[120px] lg:tracking-[-0.055em]">
                {stat.value}
              </p>
              <h3 className="text-[17px] font-normal leading-[24px] text-[#F5F5F7] lg:text-[22px] lg:leading-[28px]">
                {stat.title}
              </h3>
              <p className="max-w-[300px] text-[13px] leading-[21px] text-[#9A9BA3] lg:text-[15px] lg:leading-[23px]">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
