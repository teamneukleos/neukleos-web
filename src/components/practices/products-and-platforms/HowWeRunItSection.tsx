const steps = [
  {
    title: "Product and design",
    description:
      "Research, prototypes and a product your customers test before you pay to build it.",
  },
  {
    title: "Build and integrate",
    description:
      "Web and mobile, connected to your payments, CRM and the systems you already run.",
  },
  {
    title: "Launch and growth",
    description:
      "Go-to-market and performance marketing from the same team that built it.",
  },
  {
    title: "Run and improve",
    description: "Hosting, AI support and a weekly read-out on sign-ups, usage and revenue.",
  },
] as const;

export default function HowWeRunItSection() {
  return (
    <section aria-labelledby="how-we-run-it-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-8 lg:py-28">
        <h2
          id="how-we-run-it-heading"
          className="mb-12 text-left text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:mb-14 lg:text-[44px]"
        >
          <span className="block text-white">How we run it</span>
          <span className="block text-[#7A7A80]">Built, launched and grown by one team</span>
        </h2>

        <ul className="divide-y divide-white/[0.1] border-t border-white/[0.1]">
          {steps.map((step) => (
            <li
              key={step.title}
              className="grid grid-cols-1 items-start gap-3 py-6 md:grid-cols-[1fr_1.45fr] md:items-center md:gap-8 lg:py-7"
            >
              <h3 className="text-[18px] font-normal tracking-[-0.01em] text-white sm:text-[20px]">
                {step.title}
              </h3>
              <p className="text-[13px] leading-[1.5] text-[#8E8E93]">{step.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
