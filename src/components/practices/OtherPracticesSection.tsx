import Image from "next/image";

export type OtherPracticeCard = {
  title: string;
  body: string;
  image: { src: string; alt: string };
};

type OtherPracticesSectionProps = {
  subtitle: string;
  cards: readonly OtherPracticeCard[];
  paddingClassName?: string;
};

export default function OtherPracticesSection({
  subtitle,
  cards,
  paddingClassName = "lg:py-[120px]",
}: OtherPracticesSectionProps) {
  return (
    <section aria-labelledby="rest-of-team-heading" className="bg-black text-white">
      <div className={`mx-auto w-full max-w-[1440px] px-6 lg:px-[120px] ${paddingClassName}`}>
        <h2
          id="rest-of-team-heading"
          className="mb-10 text-3xl font-normal leading-[1.12] tracking-[-0.02em] lg:text-[48px] lg:leading-[56px]"
        >
          <span className="block text-[#F5F5F7]">The rest of the team</span>
          <span className="block text-[#6E6F77]">{subtitle}</span>
        </h2>

        <div className="flex flex-col gap-5 lg:flex-row">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-[#1C1C21] bg-linear-to-b from-[#0B0B0E] to-[#070708]"
            >
              <div className="flex h-[200px] shrink-0 items-center justify-center border-b border-[#16161A]">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  width={252}
                  height={180}
                  sizes="252px"
                  className="h-[180px] w-[252px] object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 px-7 pt-[26px] pb-[30px]">
                <h3 className="text-[26px] font-normal leading-[31px] tracking-[-0.015em] text-[#F5F5F7]">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[23px] text-[#9A9BA3]">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
