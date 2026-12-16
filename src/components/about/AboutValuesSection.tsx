const values = [
  { title: "Integrity", text: "We say what we mean, own our mistakes and fix them fast." },
  { title: "Innovation", text: "We take on hard problems and make them simpler. Substance over fluff." },
  { title: "Communication", text: "We over-communicate. If you think it, say it, and bring a solution." },
  { title: "Impact", text: "We make teams more effective and set the bar for our industry." },
  { title: "Ownership", text: "We own the whole job, see it through and find a way to get it done." },
  { title: "Enterprise", text: "We care about results more than effort, and we make money the right way." },
  { title: "Care", text: "People first, details always. We respect everyone we work with." },
  { title: "Excellence", text: "Quality is a habit. We keep asking why, and why not." },
];

export default function AboutValuesSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24 pt-10 lg:px-0 lg:pb-[120px] lg:pt-10">
      <h2 className="mb-12 flex flex-col text-[36px] leading-[1.2] tracking-[-0.02em] sm:text-[42px] lg:mb-12 lg:text-[48px] lg:leading-[56px]">
        <span className="text-[#F5F5F7]">What we hold each other to</span>
        <span className="text-[#6E6F77]">Eight values, used in every review</span>
      </h2>
      <div className="grid grid-cols-1 border-t border-[#1C1C21] sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value, index) => (
          <article key={value.title} className={`flex min-h-[178px] flex-col gap-2.5 border-b border-[#1C1C21] py-8 pr-7 sm:px-7 ${index % 2 === 0 ? "sm:pl-0" : "sm:border-l"} ${index % 4 !== 0 ? "lg:border-l lg:pl-7" : "lg:border-l-0 lg:pl-0"} ${index >= 4 ? "lg:border-b-0" : ""} ${index === 4 ? "sm:border-l-0" : ""} ${index === 7 ? "border-b-0" : ""}`}>
            <h3 className="text-[22px] leading-[30px] tracking-[-0.01em] text-[#F5F5F7] sm:text-[24px]">{value.title}</h3>
            <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{value.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
