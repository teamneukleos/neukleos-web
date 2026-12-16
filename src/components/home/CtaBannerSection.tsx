import Image from "next/image";
import Link from "next/link";

const CONTACT_HREF = "/contact";
const EMAIL = "we@neukleos.com";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function CtaBannerSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-black px-6 py-24 lg:min-h-[580px] lg:py-40"
    >
      <Image
        src="/images/cta/neukleos-cta.png"
        alt="Smiling woman in glasses looking down at her phone, with plants behind her"
        fill
        sizes="100vw"
        className="object-cover object-[50%_35%]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.75) 70%, #000000 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.10) 20%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <div className="relative z-10 flex w-full max-w-[1200px] flex-col items-center justify-center text-center">
        <h2
          id="cta-heading"
          className="text-[34px] font-normal leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl md:text-7xl lg:text-[84px] lg:leading-[88px]"
        >
          <span className="block">Start with one process.</span>
          <span className="block">Watch the company change.</span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href={CONTACT_HREF}
            className={`rounded-[6px] border border-white bg-white px-7 py-3.5 text-[15px] font-medium text-[#050505] transition hover:bg-neutral-200 ${focusRing}`}
          >
            Talk to us
          </Link>
          <a
            href={`mailto:${EMAIL}`}
            className={`rounded-[6px] border border-white/15 bg-[#0B0B0B]/90 px-7 py-3.5 text-[15px] font-normal text-white transition hover:border-white/40 hover:bg-black ${focusRing}`}
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
