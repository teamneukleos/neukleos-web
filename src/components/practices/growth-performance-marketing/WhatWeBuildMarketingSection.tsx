import Image from "next/image";

const capabilities = [
  {
    title: "Creative testing at scale",
    description:
      "Hundreds of on-brand versions made with AI, tested in market, the best ones scaled.",
    iconSlots: ["meta", "tiktok", "youtube"],
  },
  {
    title: "Always-on buying",
    description:
      "Bids and budgets that move toward sales every day, without a person signing off the big shifts.",
    iconSlots: ["google-ads", "meta", "tiktok"],
  },
  {
    title: "Customer journeys that follow up",
    description:
      "The right message on WhatsApp or email when someone browses, buys or goes quiet.",
    iconSlots: ["whatsapp", "hubspot", "mailchimp"],
  },
  {
    title: "Briefs to launch, faster",
    description:
      "Research, briefs, scripts and cut-downs drafted with AI and finished by our creatives.",
    iconSlots: ["figma", "notion", "anthropic"],
  },
  {
    title: "Creators you can measure",
    description:
      "Influencer programmes tied to codes, links and sales, not just views and likes.",
    iconSlots: ["instagram", "tiktok", "youtube"],
  },
] as const;

export default function WhatWeBuildMarketingSection() {
  return (
    <section aria-labelledby="what-we-build-marketing-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 pb-24 pt-10 lg:px-8 lg:pb-32 lg:pt-14">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <h2
            id="what-we-build-marketing-heading"
            className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]"
          >
            <span className="block text-white">What we build</span>
            <span className="block text-[#7A7A80]">A marketing team that tests everything</span>
          </h2>
          <p className="max-w-[310px] text-[12.5px] leading-[1.5] text-[#8E8E93] sm:text-[13px] lg:pb-1">
            We run it with your team or your agency. The tools stay yours when we step back.
          </p>
        </div>

        <ul className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="grid grid-cols-1 items-start gap-3 py-6 lg:grid-cols-[1.2fr_1.45fr_auto] lg:items-center lg:gap-8 lg:py-8"
            >
              <h3 className="text-[20px] font-normal tracking-[-0.015em] text-white sm:text-[22px] lg:text-[23px]">
                {capability.title}
              </h3>
              <p className="max-w-[400px] text-[12.5px] leading-[1.55] text-[#8E8E93] sm:text-[13px]">
                {capability.description}
              </p>
              <ul
                aria-label="Platform logo slots"
                className="flex shrink-0 items-center gap-3.5 pt-1 text-white/85 lg:justify-end lg:pt-0"
              >
                {capability.iconSlots.map((icon) => (
                  <li key={icon} aria-hidden="true" className="size-[18px] shrink-0">
                    <Image
                      src={`/images/marketing-icons/${icon}.svg`}
                      alt=""
                      aria-hidden="true"
                      width={18}
                      height={18}
                      sizes="18px"
                      className="size-[18px] object-contain"
                    />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
