const capabilities = [
  {
    title: "Customer and member apps",
    description: "Ordering, loyalty and accounts in one app you own, with AI support built in.",
  },
  {
    title: "Portals and marketplaces",
    description: "Places where customers, dealers or creators meet, trade and get paid.",
  },
  {
    title: "Subscriptions and memberships",
    description: "Recurring products with billing, access and community in place from day one.",
  },
] as const;

export default function WhatWeBuildProductsSection() {
  return (
    <section aria-labelledby="what-we-build-products-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-8 lg:py-28">
        <h2
          id="what-we-build-products-heading"
          className="mb-12 text-left text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:mb-14 lg:text-[44px]"
        >
          <span className="block text-white">What we build</span>
          <span className="block text-[#7A7A80]">Products with revenue behind them</span>
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {capabilities.map((capability) => (
            <article key={capability.title} className="border-t border-white/[0.12] pt-6 text-left">
              <h3 className="mb-2.5 text-[18px] font-normal text-white lg:text-[20px]">
                {capability.title}
              </h3>
              <p className="max-w-[310px] text-[13px] leading-[1.55] text-[#8E8E93]">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
