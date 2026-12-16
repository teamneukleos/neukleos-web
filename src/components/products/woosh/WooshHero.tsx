import Image from "next/image";
import Link from "next/link";

const START_CAMPAIGN = "mailto:we@neukleos.com?subject=Start%20a%20Woosh%20campaign";

const creators = [
  {
    handle: "@adaeze.glow",
    niche: "Skincare · 88k",
    sales: "₦3.2m sold",
    image: "/images/woosh/hero-adaeze.jpg",
    alt: "Skincare creator",
  },
  {
    handle: "@dayo.fits",
    niche: "Menswear · 164k",
    sales: "₦4.1m sold",
    image: "/images/woosh/hero-dayo.jpg",
    alt: "Menswear creator",
  },
  {
    handle: "@kemi.curls",
    niche: "Hair · 212k",
    sales: "₦2.7m sold",
    image: "/images/woosh/hero-kemi.jpg",
    alt: "Hair creator",
  },
  {
    handle: "@kunle.unboxed",
    niche: "Tech · 203k",
    sales: "₦5.6m sold",
    image: "/images/woosh/hero-kunle.jpg",
    alt: "Technology creator",
  },
  {
    handle: "@lola.skin",
    niche: "Beauty · 142k",
    sales: "₦4.3m sold",
    image: "/images/woosh/hero-lola.jpg",
    alt: "Beauty creator",
  },
  {
    handle: "@tunde.tests",
    niche: "Gadgets · 97k",
    sales: "₦1.9m sold",
    image: "/images/woosh/hero-tunde.jpg",
    alt: "Gadgets creator",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function WooshHero() {
  return (
    <>
      <section aria-labelledby="woosh-heading" className="bg-black px-6 pt-14 pb-12 text-center lg:pt-20 lg:pb-14">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center text-[12px] font-normal">
            <span className="text-[#7A7A80]">Products</span>
            <span aria-hidden="true" className="mx-2 text-[#52525B]">
              /
            </span>
            <span aria-current="page" className="text-white">
              Woosh
            </span>
          </nav>

          <h1
            id="woosh-heading"
            className="max-w-[820px] text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]"
          >
            <span className="block">The creators your</span>
            <span className="block">customers trust, booked</span>
            <span className="block">at scale.</span>
          </h1>

          <p className="mt-5 max-w-[620px] text-[14px] leading-[1.55] text-[#8E8E93] sm:text-[15px]">
            Find the right creators, brief hundreds at once, approve every video before it posts, and see exactly what each one sold.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={START_CAMPAIGN}
              className={`rounded-[6px] bg-white px-5 py-3 text-[13px] font-medium text-[#0A0A0A] transition hover:bg-neutral-200 ${focusRing}`}
            >
              Start a campaign
            </a>
            <Link href="#creator-earnings" className={`text-[12.5px] font-normal text-white underline underline-offset-4 decoration-white/60 transition hover:text-neutral-300 ${focusRing}`}>
              I&apos;m a creator
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Creators on Woosh" className="w-full overflow-hidden pb-16 lg:pb-24">
        <div className="relative left-1/2 grid w-[1960px] -translate-x-1/2 grid-cols-6 gap-5">
          {creators.map((creator) => (
            <article key={creator.handle} className="flex w-[300px] shrink-0 flex-col gap-4 text-left">
              <div className="relative h-[520px] w-[300px] overflow-hidden rounded-2xl bg-[#141416]">
                <Image
                  src={creator.image}
                  alt={creator.alt}
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 text-[16px]">
                <p className="min-w-0">
                  <span className="block font-normal leading-5 text-white">{creator.handle}</span>
                  <span className="block text-[14px] leading-[18px] text-[#9A9BA3]">{creator.niche}</span>
                </p>
                <span className="shrink-0 text-right font-normal leading-5 text-white">{creator.sales}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
