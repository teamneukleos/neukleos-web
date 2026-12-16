const metrics = [
  {
    value: "12,000+",
    description: "creators to search, by audience and past sales",
  },
  {
    value: "48 hrs",
    description: "from brief to the first approved video",
  },
  {
    value: "3.1x",
    description: "sales per naira against paid social alone",
  },
];

export default function WooshMetricsStrip() {
  return (
    <section aria-label="Woosh campaign metrics" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 pt-10 pb-20 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 divide-y divide-white/[0.1] md:grid-cols-3 md:divide-x md:divide-y-0">
          {metrics.map((metric, index) => (
            <div
              key={metric.value}
              className={`py-6 text-left md:py-2 md:px-10 ${index === 0 ? "first:pl-0" : ""} ${index === metrics.length - 1 ? "last:pr-0" : ""}`}
            >
              <p className="text-5xl font-normal leading-none tracking-[-0.035em] text-white sm:text-6xl lg:text-[72px]">
                {metric.value}
              </p>
              <p className="mt-4 max-w-[270px] text-[12.5px] leading-[1.45] text-[#7A7A80] sm:text-[13px]">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-[11px] font-normal text-[#52525B]">Illustrative figures</p>
      </div>
    </section>
  );
}
