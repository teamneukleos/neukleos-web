const rules = [
  { title: "Fix the process, not the slide", text: "We rebuild how the work gets done. If nothing changes on Monday morning, we haven’t finished." },
  { title: "Your tools, your data", text: "We build inside the systems you already pay for, on your cloud. You own everything we make." },
  { title: "A number every week", text: "Hours saved, sales added, customers answered. Reported weekly, in plain words." },
];

export default function AboutRulesSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24 lg:px-0 lg:pb-[100px]">
      <h2 className="mb-10 flex flex-col text-[38px] leading-[1.16] tracking-[-0.02em] sm:text-[44px] lg:text-[48px] lg:leading-[56px]">
        <span className="text-[#F5F5F7]">How we work</span>
        <span className="text-[#6E6F77]">Three rules we don’t bend</span>
      </h2>
      <div className="grid grid-cols-1 border-t border-[#1C1C21] md:grid-cols-3">
        {rules.map((rule, index) => (
          <article key={rule.title} className={`flex flex-col gap-3 border-b border-[#1C1C21] pt-9 pb-8 md:border-b-0 ${index === 0 ? "md:pr-9" : "md:border-l md:px-9"}`}>
            <h3 className="text-[23px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[26px]">{rule.title}</h3>
            <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{rule.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
