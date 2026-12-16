import Image from "next/image";
import Link from "next/link";

const earnings = [
  ["Glow serum · 3 videos", "₦255,000"],
  ["Hair oil · 1 video", "₦95,000"],
  ["Kitchenware · 4 videos", "₦290,000"],
] as const;

export default function CreatorEarningsSection() {
  return (
    <section id="creator-earnings" className="bg-black text-white">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-6 py-20 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative aspect-[0.88/1] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141416]">
          <Image
            src="/images/woosh/creator-earnings-home.jpg"
            alt="Smiling creator filming a selfie video in a white knit sweater"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="text-left">
          <h2 className="text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px]">
            Creators: get briefs
            <br />
            from brands you like.
            <br />
            Get paid in 48 hours.
          </h2>
          <p className="mt-5 max-w-[460px] text-[13.5px] leading-[1.55] text-[#8E8E93] sm:text-[14px]">
            Set your rate once. Briefs arrive with the product, the deadline and the fee already agreed, and the money lands two days after the brand approves.
          </p>

          <div className="mt-9 divide-y divide-white/[0.1] border-t border-white/[0.1]">
            <div className="flex items-center justify-between gap-4 py-4">
              <span className="text-[12px] text-[#7A7A80]">@ife.at.home earned in November</span>
              <span className="shrink-0 text-2xl font-normal tracking-[-0.02em] text-white tabular-nums sm:text-[26px]">₦640,000</span>
            </div>
            {earnings.map(([label, amount]) => (
              <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-[12px]">
                <span className="text-[#8E8E93]">{label}</span>
                <span className="shrink-0 text-white/90 tabular-nums">{amount}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="mailto:we@neukleos.com" className="rounded-[6px] bg-white px-5 py-3 text-[13px] font-medium text-[#0A0A0A] transition hover:bg-neutral-200">
              Join as a creator
            </Link>
            <Link href="#payouts" className="text-[12.5px] font-normal text-white underline underline-offset-4 decoration-white/60 transition hover:text-neutral-300">
              How payouts work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
