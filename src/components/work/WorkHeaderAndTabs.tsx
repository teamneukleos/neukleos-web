"use client";

export const WORK_CATEGORIES = [
  "All work",
  "Operations",
  "Marketing",
  "Go-to-market",
  "Measurement",
  "Creative",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

type WorkHeaderAndTabsProps = {
  activeCategory: WorkCategory;
  onCategoryChange: (category: WorkCategory) => void;
};

export default function WorkHeaderAndTabs({
  activeCategory,
  onCategoryChange,
}: WorkHeaderAndTabsProps) {
  return (
    <section aria-labelledby="work-heading">
      <h1
        id="work-heading"
        className="pt-14 pb-10 text-left text-4xl font-normal leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:pt-20 lg:pb-12 lg:text-[62px]"
      >
        <span className="block text-white">Work that moved</span>
        <span className="block text-[#7A7A80]">a number</span>
      </h1>

      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-center">
        <div
          aria-label="Filter case studies"
          className="min-w-0 flex items-center gap-6 overflow-x-auto [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
          role="group"
        >
          {WORK_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 whitespace-nowrap border-b pb-2 text-[12.5px] transition ${
                  isActive
                    ? "border-white font-medium text-white"
                    : "border-transparent font-normal text-[#7A7A80] hover:text-neutral-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="shrink-0 text-[12px] font-normal text-[#7A7A80]">
          Banking, fintech, education, FMCG, real estate
        </p>
      </div>
    </section>
  );
}
