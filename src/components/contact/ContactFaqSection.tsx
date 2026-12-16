const questions = [
  { question: "Do you work with small businesses?", answer: "Yes. We work with companies of every size, from a single shop to a national bank. If you want creators talking about your brand, Woosh lets any business run an influencer or UGC campaign on its own." },
  { question: "Will you replace our current agency or systems?", answer: "Usually not. We build inside the tools you already pay for, and work alongside your agencies when that’s what’s best for the business." },
  { question: "Who owns what you build?", answer: "You do. The code, the models, the content and the data stay with your business." },
  { question: "How do you handle our data?", answer: "Under a signed agreement, on your cloud where possible, in line with the Nigeria Data Protection Act and UK GDPR." },
];

export default function ContactFaqSection() {
  return (
    <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 pb-24 pt-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-24 lg:px-0 lg:pb-[140px]">
      <h2 className="text-[40px] leading-[1.16] tracking-[-0.02em] text-[#F5F5F7] sm:text-[48px] sm:leading-[56px]">Before you write</h2>
      <div className="divide-y divide-[#1C1C21] border-y border-[#1C1C21]">
        {questions.map((item) => (
          <article key={item.question} className="flex flex-col gap-2.5 py-7">
            <h3 className="text-[19px] leading-7 text-[#F5F5F7] sm:text-[21px]">{item.question}</h3>
            <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
