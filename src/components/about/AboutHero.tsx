import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative flex h-[900px] min-h-[720px] flex-col justify-end overflow-hidden bg-black">
      <Image src="/images/about/about-hero.jpg" alt="The Neukleos team gathered around a laptop in their Lagos office" fill priority sizes="100vw" className="object-cover object-[50%_40%]" />
      <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "linear-gradient(in oklab 90deg, #000000B3 0%, #00000066 45%, #00000000 70%), linear-gradient(in oklab 180deg, #000000A6 0%, #00000000 20%, #00000000 40%, #000000D9 80%, #000000 100%)" }} />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-10 px-6 pb-16 sm:px-10 sm:pb-20 lg:px-[120px]">
        <div className="flex w-full max-w-[1000px] flex-col gap-7">
          <p className="text-[13px] leading-[18px] text-[#F5F5F7]">About Neukleos</p>
          <h1 className="text-[58px] leading-[0.96] tracking-[-0.045em] text-[#F5F5F7] sm:text-[76px] lg:text-[96px] lg:leading-[92px]">
            We put AI to work inside<br />real businesses
          </h1>
          <p className="max-w-[600px] text-[18px] leading-[27px] text-white/90 sm:text-[21px] sm:leading-[31px]">
            Strategists, engineers, analysts and creatives in Lagos and London. We started in marketing and kept going until the whole business moved.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#team" className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F5F5F7] px-[22px] text-[15px] font-medium text-black transition hover:bg-white">Meet the team</Link>
            <Link href="/work" className="inline-flex h-12 items-center justify-center rounded-lg border border-white/35 bg-black/20 px-[21px] text-[15px] text-white transition hover:bg-white/10">See the work</Link>
          </div>
        </div>
        <div className="hidden w-[220px] shrink-0 flex-col gap-1 pb-1.5 xl:flex">
          <p className="text-[13px] leading-[18px] text-[#F5F5F7]">Neukleos, Ikeja GRA</p>
          <p className="text-[13px] leading-[18px] text-white/65">Most of the work happens around one table, with the client in the room.</p>
        </div>
      </div>
    </section>
  );
}
