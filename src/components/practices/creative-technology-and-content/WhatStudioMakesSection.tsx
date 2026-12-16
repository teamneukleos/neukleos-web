const capabilities = [
  {
    title: "AR and filters",
    body: "Try-ons, games and lenses on Instagram, TikTok, Snapchat and the web.",
  },
  {
    title: "3D and motion",
    body: "Product renders, launch films and packshots without a shoot.",
  },
  {
    title: "AI-made content",
    body: "Hundreds of on-brand versions for testing, finished by people.",
  },
  {
    title: "Interactive",
    body: "Games, microsites and experiences people come back to.",
  },
] as const;

export default function WhatStudioMakesSection() {
  return (
    <section aria-labelledby="what-studio-makes-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 py-20 lg:px-8 lg:py-28">
        <h2
          id="what-studio-makes-heading"
          className="mb-12 text-left text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:mb-14 lg:text-[44px]"
        >
          <span className="block text-white">What the studio makes</span>
          <span className="block text-[#7A7A80]">With AI in the toolkit, never instead of taste</span>
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <article key={capability.title} className="border-t border-white/[0.12] pt-5 text-left">
              <h3 className="mb-2 text-[16px] font-normal text-white sm:text-[17px]">
                {capability.title}
              </h3>
              <p className="text-[12.5px] leading-[1.5] text-[#7A7A80] sm:text-[13px]">
                {capability.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
