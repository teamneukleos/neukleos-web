import Image from "next/image";
import Link from "next/link";

const WAREHOUSE_IMAGE = "/images/operations/operations-hero.jpg";
const AUDIT_EMAIL = "mailto:we@neukleos.com?subject=Book%20an%20audit";
const WORK_ANCHOR = "/#work-so-far";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function OperationsHero() {
  return (
    <section
      aria-labelledby="operations-heading"
      className="relative flex h-[760px] w-full flex-col justify-end overflow-hidden bg-black text-white lg:h-[900px]"
    >
      <Image
        src={WAREHOUSE_IMAGE}
        alt="Distribution depot in Ikeja where stock, orders and dispatch update in one place"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_30%]"
      />

      {/* Paper hero shade: left-to-right and top-to-bottom fades. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #000000B3 0%, #00000066 45%, #00000000 70%), linear-gradient(180deg, #000000A6 0%, #00000000 20%, #00000000 40%, #000000D9 80%, #000000 100%)",
        }}
      />

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-end gap-10 px-6 pb-12 sm:pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-[120px] lg:pb-[80px]">
        <div className="w-full lg:w-[1000px]">
          <nav aria-label="Breadcrumb" className="mb-7 text-[15px] font-normal leading-5">
            <ol className="flex flex-wrap items-center gap-2.5">
              <li className="text-[#F5F5F7B3]">What we do</li>
              <li aria-hidden="true" className="text-[#F5F5F7B3]">
                /
              </li>
              <li aria-current="page" className="text-[#F5F5F7]">
                AI and digital transformation
              </li>
            </ol>
          </nav>

          <h1
            id="operations-heading"
            className="text-[42px] font-normal leading-[1.05] tracking-[-0.045em] text-[#F5F5F7] sm:text-[64px] lg:text-[96px] lg:leading-[92px]"
          >
            <span className="block">Faster operations that</span>
            <span className="block">never lose a customer</span>
          </h1>

          <p className="mt-7 max-w-[600px] text-[17px] leading-[28px] text-[#F5F5F7E6] sm:text-[21px] lg:leading-[31px]">
            We find the slow, manual steps in sales, service and finance, and rebuild them with AI
            inside the tools your team already uses.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={AUDIT_EMAIL}
              className={`rounded-lg bg-[#F5F5F7] px-[22px] py-[14px] text-[16px] font-medium leading-5 text-black transition hover:bg-neutral-200 ${focusRing}`}
            >
              Book an audit
            </a>
            <Link
              href={WORK_ANCHOR}
              className={`rounded-lg border border-[#FFFFFF59] px-[21px] py-[13px] text-[16px] font-medium leading-5 text-[#F5F5F7] transition hover:bg-white/10 ${focusRing}`}
            >
              See the work
            </Link>
          </div>
        </div>

        <aside className="w-full shrink-0 border-t border-white/10 pt-4 lg:w-[220px] lg:border-0 lg:pb-1.5 lg:pt-0">
          <h2 className="mb-1 text-[13px] font-normal leading-[18px] text-[#F5F5F7]">
            Distribution depot, Ikeja
          </h2>
          <p className="text-[13px] leading-[18px] text-[#F5F5F7A6]">
            Stock, orders and dispatch now update in one place as the day moves.
          </p>
        </aside>
      </div>
    </section>
  );
}
