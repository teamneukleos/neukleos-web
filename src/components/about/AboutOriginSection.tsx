const details = [
  { title: "Where we work", text: "Ikeja GRA in Lagos, and Shoreditch in London. Clients across Nigeria and the UK." },
  { title: "Who we work with", text: "Banks, schools, FMCG and consumer brands, and the agencies that serve them." },
  { title: "Recognition", text: "D&AD award winners. Partners of Meta, Google and Eskimi." },
];

export default function AboutOriginSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24 sm:py-28 lg:px-0 lg:py-[140px]">
      <div className="flex flex-col gap-16">
        <h2 className="max-w-[1180px] text-[32px] leading-[1.2] tracking-[-0.025em] text-[#F5F5F7] sm:text-[38px] lg:text-[44px] lg:leading-[54px]">
          Neukleos started in Lagos as a growth agency, with strategy, creative, media and performance marketing under one roof. <span className="text-[#6E6F77]">Clients kept asking us to fix what happened after the campaign: the orders, the service, the reporting. So we did.</span>
        </h2>
        <div className="grid grid-cols-1 gap-8 border-t border-[#1C1C21] pt-10 md:grid-cols-3 md:gap-16">
          {details.map((item) => (
            <div key={item.title} className="flex flex-col gap-2.5">
              <h3 className="text-[15px] leading-5 text-[#9A9BA3]">{item.title}</h3>
              <p className="text-[17px] leading-[27px] text-[#F5F5F7] sm:text-[18px]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
