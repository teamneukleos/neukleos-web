const steps = [
  { title: "A partner replies", text: "Within one working day, with two or three questions about how the work runs today." },
  { title: "We look at one process", text: "A free audit of the step that costs you most, with your team, in your tools." },
  { title: "You see what would change", text: "The before and after, the number we’d move, and what it costs. You decide from there." },
];

export default function ContactProcessSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-10 lg:px-0 lg:pb-[120px]">
      <h2 className="mb-12 flex flex-col text-[38px] leading-[1.16] tracking-[-0.02em] sm:text-[44px] lg:mb-12 lg:text-[48px] lg:leading-[56px]">
        <span className="text-[#F5F5F7]">What happens after you send it</span>
        <span className="text-[#6E6F77]">No pitch deck, no sales chase</span>
      </h2>
      <div className="grid grid-cols-1 border-t border-[#1C1C21] md:grid-cols-3">
        {steps.map((step, index) => (
          <article key={step.title} className={`flex flex-col gap-3 border-b border-[#1C1C21] pt-9 pb-8 md:border-b-0 ${index === 0 ? "md:pr-9" : "md:border-l md:px-9"}`}>
            <h3 className="text-[23px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[26px]">{step.title}</h3>
            <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
