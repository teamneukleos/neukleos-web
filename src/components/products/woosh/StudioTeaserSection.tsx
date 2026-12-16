import Image from "next/image";
import Link from "next/link";

export default function StudioTeaserSection() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-6 pt-6 pb-20 lg:grid-cols-[1.15fr_0.95fr] lg:gap-14 lg:px-8 lg:pt-10 lg:pb-24">
        <div className="border-t border-white/[0.1] pt-10">
          <p className="mb-3 text-[11.5px] font-normal text-[#7A7A80]">Also from Neukleos</p>
          <h3 className="text-3xl font-normal leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">Studio</h3>
          <p className="mt-4 max-w-[390px] text-[13px] leading-[1.55] text-[#8E8E93] sm:text-[13.5px]">
            On-brand ads, product shots and short videos for your business, made with AI and checked by our creatives.
          </p>
          <Link href="/products/studio" className="mt-6 inline-block text-[12.5px] font-normal text-white underline underline-offset-4 decoration-white/60 transition hover:text-neutral-300">
            Explore Studio
          </Link>
        </div>

        <div className="relative aspect-[1.48/1] w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141416] lg:ml-auto">
          <Image
            src="/images/products/studio-preview.jpg"
            alt="Creative in burgundy velvet blazer holding a vintage Super 8 film camera against a warm ochre studio backdrop"
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
