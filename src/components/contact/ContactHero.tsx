import Image from "next/image";
import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="relative flex h-[720px] min-h-[640px] flex-col justify-end overflow-hidden bg-black">
      <Image src="/images/contact/contact-hero-lagos.jpg" alt="Aerial view of Lagos at twilight" fill priority sizes="100vw" className="object-cover object-[50%_55%]" />
      <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: "linear-gradient(in oklab 90deg, #000000B3 0%, #00000066 45%, #00000000 70%), linear-gradient(in oklab 180deg, #000000A6 0%, #00000000 20%, #00000000 40%, #000000D9 80%, #000000 100%)" }} />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 px-6 pb-16 sm:px-10 sm:pb-20 lg:flex-row lg:items-end lg:px-[120px]">
        <div className="flex w-full max-w-[820px] flex-col gap-7">
          <p className="text-[13px] leading-[18px] text-[#F5F5F7]">Contact</p>
          <h1 className="text-[58px] leading-[0.96] tracking-[-0.045em] text-[#F5F5F7] sm:text-[76px] lg:text-[96px] lg:leading-[92px]">
            Tell us what’s slowing<br />you down
          </h1>
          <p className="max-w-[600px] text-[18px] leading-[27px] text-white/80 sm:text-[21px] sm:leading-[31px]">
            A partner replies within one working day. If it’s a fit, we start by auditing one process for free and showing you what would change.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#contact-form" className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F5F5F7] px-[22px] text-[15px] font-medium text-black transition hover:bg-white">Start the form</Link>
            <a href="mailto:we@neukleos.com" className="inline-flex h-12 items-center justify-center rounded-lg border border-white/35 bg-black/20 px-[21px] text-[15px] text-white transition hover:bg-white/10">we@neukleos.com</a>
          </div>
        </div>
        <div className="hidden w-[220px] shrink-0 flex-col gap-1 pb-1.5 xl:flex">
          <p className="text-[13px] leading-[18px] text-[#F5F5F7]">Lagos, from Ozumba Mbadiwe</p>
          <p className="text-[13px] leading-[18px] text-white/65">Offices in Ikeja GRA and London. Clients across Nigeria and the UK.</p>
        </div>
      </div>
    </section>
  );
}
