import Link from "next/link";

const tiers = [
  {
    name: "Starter",
    description: "For a brand's first creator campaign",
    price: "Free",
    features: ["Search every creator on Woosh", "Up to 10 creators a campaign", "Pay creators on approval"],
    action: "Start free",
    href: "mailto:we@neukleos.com",
    featured: false,
  },
  {
    name: "Growth",
    description: "For brands running creators every month",
    price: "₦250,000",
    suffix: "a month",
    features: ["Up to 200 creators a campaign", "Contracts, usage rights and payouts handled", "Sales tracked with codes and links"],
    action: "Start Growth",
    href: "mailto:we@neukleos.com",
    featured: true,
  },
  {
    name: "Scale",
    description: "For agencies and national launches",
    price: "Custom",
    suffix: "pricing",
    features: ["Unlimited creators and brands", "A Neukleos creator team runs it with you", "Paid boosts on Meta and TikTok"],
    action: "Talk to us",
    href: "/contact",
    featured: false,
  },
] as const;

export default function WooshPricingSection() {
  return (
    <section id="pricing" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 pt-16 pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <h2 className="mb-12 text-left text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
          <span className="block text-white">Simple pricing</span>
          <span className="block text-[#7A7A80]">Creators are paid on approval, never before</span>
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article key={tier.name} className={`flex flex-col justify-between rounded-2xl border p-7 text-left sm:p-8 ${tier.featured ? "border-white/20 bg-[#121215]" : "border-white/[0.08] bg-[#0B0B0D]"}`}>
              <div>
                <header>
                  <h3 className="text-[13px] font-medium text-white">{tier.name}</h3>
                  <p className="mt-1 text-[12px] text-[#7A7A80]">{tier.description}</p>
                </header>
                <p className="my-8 flex items-baseline gap-1.5 text-3xl font-normal tracking-[-0.02em] text-white sm:text-[36px]">
                  <span>{tier.price}</span>
                  {"suffix" in tier && <span className="text-[12px] tracking-normal text-[#7A7A80]">{tier.suffix}</span>}
                </p>
                <ul className={`mb-9 space-y-3 text-[12.5px] ${tier.featured ? "text-[#A3A3A8]" : "text-[#8E8E93]"}`}>
                  {tier.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <Link href={tier.href} className={`block w-full rounded-[6px] py-3 text-center text-[13px] transition ${tier.featured ? "bg-white font-medium text-[#0A0A0A] hover:bg-neutral-200" : "border border-white/20 bg-transparent font-normal text-white hover:bg-white/10"}`}>
                {tier.action}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
