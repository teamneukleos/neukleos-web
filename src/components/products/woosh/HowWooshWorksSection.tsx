import Image from "next/image";

const searchCreators = [
  {
    handle: "@zara.naturals",
    rate: "₦95k",
    match: "Audience match 94%",
    progress: "w-[94%]",
    image: "/images/woosh/search-zara.jpg",
  },
  {
    handle: "@ife.at.home",
    rate: "₦70k",
    match: "Audience match 89%",
    progress: "w-[89%]",
    image: "/images/woosh/search-ife.jpg",
  },
  {
    handle: "@seun.shoots",
    rate: "₦120k",
    match: "Audience match 81%",
    progress: "w-[81%]",
    image: "/images/woosh/search-seun.jpg",
  },
];

const reviewChecks = [
  "Product on screen in the first 3 seconds",
  "Discount code said out loud",
  "No banned claims",
];

const creatorPerformance = [
  { handle: "@lola.skin", avatar: "/images/woosh/avatar-lola.jpg", orders: "612", sales: "₦4.3m", return: "6.2x" },
  { handle: "@adaeze.glow", avatar: "/images/woosh/avatar-adaeze.jpg", orders: "455", sales: "₦3.2m", return: "4.8x" },
  { handle: "@kemi.curls", avatar: "/images/woosh/avatar-kemi.jpg", orders: "389", sales: "₦2.7m", return: "3.9x" },
  { handle: "@temi.daily", avatar: "/images/woosh/avatar-temi.jpg", orders: "274", sales: "₦1.9m", return: "2.6x" },
];

const upNextCreators = [
  { src: "/images/woosh/queue-1.jpg", alt: "Creator queued for approval" },
  { src: "/images/woosh/queue-2.jpg", alt: "Creator queued for approval" },
  { src: "/images/woosh/queue-3.jpg", alt: "Creator queued for approval" },
];

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <h3 className="max-w-[310px] text-2xl font-normal leading-[1.14] tracking-[-0.02em] sm:text-3xl lg:text-[34px]">
      <span className="block text-white">{title}</span>
      <span className="block text-[#7A7A80]">{subtitle}</span>
    </h3>
  );
}

function SpecRows({ rows, approval }: { rows: readonly (readonly [string, string])[]; approval?: boolean }) {
  if (approval) return (
    <dl className="mt-7 flex flex-col text-[15px] leading-5">
      {rows.map(([label, value], index) => (
        <div key={label} className={`flex items-center justify-between gap-4 py-4 border-t border-[#1C1C21] ${index === rows.length - 1 ? "border-b" : ""}`}>
          <dt className="shrink-0 text-[#9A9BA3]">{label}</dt>
          <dd className="text-right text-[#F5F5F7]">{value}</dd>
        </div>
      ))}
    </dl>
  );
  return (
    <dl className="mt-8 divide-y divide-white/[0.1] border-t border-white/[0.1] text-[12px]">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-4 py-3.5">
          <dt className="shrink-0 text-[#7A7A80]">{label}</dt>
          <dd className="text-right text-white/90">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SearchMockup() {
  return (
    <div className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5 sm:p-7">
      <div className="flex min-w-0 items-center justify-between gap-3 rounded-3xl border border-white/[0.08] bg-[#141416] px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5 text-[12px] text-white/90">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 shrink-0 text-[#7A7A80]"
            fill="none"
          >
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span className="truncate">Skincare creators whose audience is women 22–34</span>
        </div>
        <span className="shrink-0 text-[11px] text-[#7A7A80]">1,284 matches</span>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px]">
        {["Lagos and Abuja", "Has sold skincare", "Under ₦100k a video"].map((filter) => (
          <span
            key={filter}
            className="rounded-[20px] border border-white/[0.08] bg-[#18181B] px-3 py-1.5 font-normal text-white/85"
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3.5">
        {searchCreators.map((creator) => (
          <article key={creator.handle} className="flex min-w-0 flex-col text-left">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#18181B]">
              <Image
                src={creator.image}
                alt={`Creator portrait for ${creator.handle}`}
                fill
                sizes="(min-width: 1024px) 25vw, 30vw"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-2.5 flex min-w-0 items-center justify-between gap-1 text-[11px]">
              <span className="min-w-0 truncate font-medium text-white">{creator.handle}</span>
              <span className="shrink-0 text-[#7A7A80]">{creator.rate}</span>
            </div>
            <p className="mt-0.5 text-[10.5px] text-[#7A7A80]">{creator.match}</p>
            <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full bg-[#3B82F6] ${creator.progress}`} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ApprovalMockup() {
  return (
    <div className="order-1 grid min-w-0 grid-cols-1 items-center gap-7 rounded-[24px] border border-[#1C1C21] bg-[#0B0B0E] p-7 sm:grid-cols-[270px_minmax(0,1fr)]">
      <div className="relative h-[480px] w-full overflow-hidden rounded-[22px] bg-[#141418] sm:w-[270px]">
        <Image
          src="/images/woosh/approval-temi.jpg"
          alt="Temi holding a skincare serum bottle for a creator video"
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 35vw, 80vw"
          className="object-cover object-[38%_50%]"
        />
        <div className="absolute inset-x-4 bottom-[18px] flex items-center gap-[10px]">
          <div className="h-[3px] flex-1 overflow-hidden rounded-[2px] bg-white/30">
            <div className="h-full w-[38%] rounded-[2px] bg-white" />
          </div>
          <span className="text-[12px] leading-[14px] text-white">0:11</span>
        </div>
      </div>

      <div className="flex h-[480px] min-w-0 flex-col justify-between text-left">
        <div className="flex flex-col gap-[22px]">
          <div className="flex flex-col gap-1.5">
            <p className="text-[13px] leading-4 text-[#9A9BA3]">Glow serum launch · video 31 of 214</p>
            <p className="text-2xl font-normal leading-[30px] tracking-[-0.01em] text-[#F5F5F7]">@temi.daily</p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[13px] leading-4 text-[#9A9BA3]">Checked against your brief</p>
            <ul className="flex flex-col gap-2 text-[15px] leading-5 text-[#F5F5F7]">
              {reviewChecks.map((check) => (
                <li key={check} className="flex items-center gap-2.5">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                    <circle cx="9" cy="9" r="9" fill="#45AA3F" />
                    <path d="M5 9.2L7.8 12L13 6.5" fill="none" stroke="#000000" strokeWidth="1.8" />
                  </svg>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-[10px]">
            <p className="text-[13px] leading-4 text-[#9A9BA3]">Up next</p>
            <div className="flex items-center gap-2">
              {upNextCreators.map((creator) => (
                <div key={creator.src} className="relative h-[84px] w-14 shrink-0 overflow-hidden rounded-3xl bg-[#18181B]">
                  <Image src={creator.src} alt={creator.alt} fill sizes="56px" className="object-cover" />
                </div>
              ))}
              <span className="flex h-[84px] w-14 shrink-0 items-center justify-center rounded-3xl bg-[#1C1C21] text-[15px] text-[#9A9BA3]">+182</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[10px]">
          <span className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#F5F5F7] px-4 text-[15px] font-medium leading-5 text-black">Approve · ₦85,000</span>
          <span className="flex h-12 shrink-0 items-center justify-center rounded-lg border border-[#3A3A42] px-[18px] text-[15px] font-medium leading-5 text-[#F5F5F7]">Ask for changes</span>
        </div>
      </div>
    </div>
  );
}

function SalesMockup() {
  return (
    <div className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-6 text-left sm:p-8">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
        <div className="min-w-0">
          <p className="text-[11px] font-normal text-[#7A7A80]">Glow serum launch · 30 days</p>
          <p className="mt-2 text-4xl font-normal leading-none tracking-[-0.03em] text-white sm:text-5xl lg:text-[46px]">₦48.6m</p>
          <p className="mt-2.5 text-[11.5px] font-normal text-[#7A7A80]">in sales from 214 creators · 3.1x return</p>
        </div>
        <svg aria-label="Sales trend rising over 30 days" role="img" width="240" height="72" viewBox="0 0 240 72" xmlns="http://www.w3.org/2000/svg" className="inline-block h-[72px] w-[240px] max-w-full shrink-0">
          <path d="M0 66 L24 62 L48 58 L72 60 L96 48 L120 44 L144 34 L168 30 L192 20 L216 14 L240 6" fill="none" stroke="#8B7CFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="mt-7 min-w-0">
        <div className="grid grid-cols-[1.6fr_0.65fr_0.75fr_0.55fr] items-center gap-3 border-b border-white/[0.08] pb-3 text-[10.5px] font-normal text-[#7A7A80]">
          <span className="text-left">Creator</span>
          <span className="text-right">Orders</span>
          <span className="text-right">Sales</span>
          <span className="text-right">Return</span>
        </div>
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {creatorPerformance.map((creator) => (
            <div key={creator.handle} className="grid grid-cols-[1.6fr_0.65fr_0.75fr_0.55fr] items-center gap-3 py-3.5 text-[12px]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#18181B]">
                  <Image src={creator.avatar} alt="" fill sizes="28px" className="object-cover" />
                </div>
                <span className="min-w-0 break-words font-normal text-white/95">{creator.handle}</span>
              </div>
              <span className="text-right tabular-nums text-white/90">{creator.orders}</span>
              <span className="text-right tabular-nums text-white/90">{creator.sales}</span>
              <span className="text-right font-normal tabular-nums text-[#7C83FF]">{creator.return}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 text-[11.5px]">
        <p className="text-[#7A7A80]">Top 20 creators drove 61% of sales</p>
        <span className="shrink-0 font-normal text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300">Rebook top 20</span>
      </div>
    </div>
  );
}

export default function HowWooshWorksSection() {
  return (
    <section aria-labelledby="how-woosh-works-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 pt-20 lg:px-8 lg:pt-28">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end">
          <h2 id="how-woosh-works-heading" className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">How Woosh works</span>
            <span className="block text-[#7A7A80]">One place, from search to sales</span>
          </h2>
          <p className="max-w-[310px] text-[12.5px] leading-[1.5] text-[#8E8E93] sm:text-[13px] lg:pb-1">
            Everything a creator campaign needs, without the spreadsheets, DMs and chasing invoices.
          </p>
        </div>

        <div className="mb-24 grid min-w-0 grid-cols-1 items-center gap-10 lg:mb-28 lg:grid-cols-[0.78fr_1.35fr] lg:gap-14">
          <div className="text-left">
            <SectionHeading title="Search by who watches." subtitle="Not by follower count." />
            <p className="mt-4 max-w-[330px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
              Filter 12,000+ creators by their audience&apos;s city, age and interests, real engagement, and what they&apos;ve sold for other brands.
            </p>
            <SpecRows rows={[["Audience data from", "Instagram, TikTok, YouTube"], ["Ranked by", "Audience match and past sales"]]} />
          </div>
          <SearchMockup />
        </div>

        <div className="mx-auto mb-24 grid w-full min-w-0 grid-cols-1 items-center gap-10 xl:mb-28 xl:max-w-[1200px] xl:grid-cols-[736px_392px] xl:gap-[72px]">
          <ApprovalMockup />
          <div className="order-2 w-full text-left xl:max-w-[392px]">
            <h3 className="flex flex-col text-[36px] font-normal leading-[1.14] tracking-[-0.025em] lg:text-[44px] lg:leading-[50px]">
              <span className="text-[#F5F5F7]">One brief to hundreds of creators.</span>
              <span className="text-[#6E6F77]">Nothing posts without you.</span>
            </h3>
            <p className="mt-4 max-w-[392px] text-[17px] leading-[27px] text-[#C9CAD0]">
              Woosh sends the offers, contracts and product. Every video is checked against your brief, you approve it, and the creator is paid within 48 hours.
            </p>
            <SpecRows approval rows={[["Handled for you", "Contracts, usage rights, delivery"], ["Creators paid", "Only after you approve"]]} />
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[0.78fr_1.35fr] lg:gap-14">
          <div className="text-left">
            <SectionHeading title="See what each creator sold." subtitle="Not just what they posted." />
            <p className="mt-4 max-w-[335px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
              Every creator gets their own code and link, so sales come back to the video that earned them. Book the ones who sell again, in one click.
            </p>
            <SpecRows rows={[["Tracked through", "Codes, links, your store"], ["Works with", "Shopify, Paystack, Flutterwave"]]} />
          </div>
          <SalesMockup />
        </div>
      </div>
    </section>
  );
}
