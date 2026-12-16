import Image from "next/image";
import Link from "next/link";
import type { Sector } from "@/data/sectors";

function Callout({
  avatar,
  name,
  role,
  note,
  placement,
}: {
  avatar: string;
  name: string;
  role: string;
  note: string;
  placement: "top" | "bottom";
}) {
  return (
    <div
      className={`absolute z-10 flex w-[min(290px,calc(100%-48px))] items-center gap-2.5 rounded-[14px] border border-white/10 bg-[#0C0C10]/90 px-3 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] sm:w-[290px] ${
        placement === "top" ? "left-3 top-3 sm:left-6 sm:top-6" : "bottom-3 right-3 sm:bottom-6 sm:right-6"
      }`}
    >
      <Image src={avatar} alt="" width={32} height={32} className="size-8 shrink-0 rounded-full object-cover" />
      <div className="min-w-0">
        <p className="truncate text-[12px] font-semibold leading-4 text-[#F5F5F7] sm:text-[12.5px]">
          {name}<span className="font-normal text-[#9A9BA3]"> · {role}</span>
        </p>
        <p className="text-[11.5px] leading-4 text-[#C9CAD0] sm:text-[12.5px]">{note}</p>
      </div>
    </div>
  );
}

export default function SectorShowcaseBlock({ sector }: { sector: Sector }) {
  return (
    <section id={sector.id} className="scroll-mt-20 border-t border-[#1C1C21] bg-black px-6 py-16 text-left lg:px-8 lg:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:gap-10">
        <header className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,700px)_400px] lg:justify-between lg:gap-16">
          <div className="flex flex-col gap-3">
            <p className="text-[15px] leading-5 text-[#9A9BA3]">{sector.title}</p>
            <h2 className="max-w-[700px] text-[36px] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F5F7] sm:text-[42px] lg:text-[48px] lg:leading-[56px]">{sector.headline}</h2>
          </div>
          <p className="max-w-[520px] text-[15px] leading-[1.6] text-[#9A9BA3] sm:text-[16px] sm:leading-[25px] lg:max-w-none">{sector.context}</p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,720px)_minmax(0,456px)] lg:gap-6">
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#060607_100%)]">
            <div className="relative flex h-[360px] shrink-0 items-center justify-center border-b border-[#16161A] sm:h-[420px] lg:h-[460px]">
              <Image
                src={sector.diagram}
                alt={`${sector.title} isometric workflow illustration`}
                width={560}
                height={400}
                sizes="(min-width: 1024px) 630px, 90vw"
                className="h-auto w-full max-w-[630px] object-contain"
              />
              <p className="absolute right-5 top-[18px] text-[12px] leading-4 text-[#6E6F77]">Illustrative example</p>
              <Callout {...sector.callouts[0]} placement="top" />
              <Callout {...sector.callouts[1]} placement="bottom" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4">
              {sector.legend.map((item, index) => (
                <div key={item.label} style={{ minHeight: sector.legendHeight }} className={`flex flex-col gap-2 border-[#16161A] p-4 sm:p-5 ${index < 3 ? "sm:border-r" : ""} ${index % 2 === 0 ? "border-r sm:border-r-0" : ""} ${index > 1 ? "border-t sm:border-t-0" : ""} ${index < 3 ? "sm:border-r" : ""}`}>
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: item.color }} />
                    <p className="text-[13px] font-normal leading-[18px] text-[#F5F5F7] sm:text-[14px]">{item.label}</p>
                  </div>
                  <p className="text-[12px] leading-[18px] text-[#9A9BA3] sm:text-[13px]">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 border-t border-[#16161A] sm:grid-cols-3">
              {sector.metrics.map((metric, index) => (
                <div key={metric.value} style={{ minHeight: sector.metricsHeight }} className={`flex flex-col gap-1.5 px-5 py-4 sm:px-5 sm:py-5 ${index < 2 ? "border-b border-[#16161A] sm:border-b-0 sm:border-r" : ""}`}>
                  <p className="text-[22px] font-normal leading-[1.15] tracking-[-0.02em] text-[#F5F5F7] sm:text-[26px] sm:leading-[30px]">{metric.value}</p>
                  <p className="text-[12px] leading-[18px] text-[#9A9BA3] sm:text-[13px]">{metric.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-8">
            <div className="divide-y divide-[#1C1C21] border-t border-[#1C1C21]">
              {sector.deliverables.map((item) => (
                <div key={item.category} className="flex flex-col gap-1 border-[#1C1C21] py-4 first:border-t-0">
                  <p className="text-[12px] leading-[18px] text-[#6E6F77]">{item.category}</p>
                  <p className="text-[14px] leading-[1.5] text-[#F5F5F7] sm:text-[15px] sm:leading-[22px]">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {sector.proof.map((proof) => {
                const content = (
                  <>
                    <p className="text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-[#F5F5F7] sm:text-[32px] sm:leading-10">{proof.value}</p>
                    <p className="text-[12px] leading-[18px] text-[#9A9BA3] sm:text-[13px]">
                      {proof.description}
                      {proof.linkText && <><span aria-hidden="true"> · </span><span className="text-[#C9CAD0] underline decoration-white/40 underline-offset-4">{proof.linkText}</span></>}
                    </p>
                  </>
                );
                const className = "flex min-h-[120px] flex-col justify-start gap-1.5 rounded-2xl border border-[#1C1C21] bg-[#0E0E12] p-4 sm:p-[18px]";
                return proof.href ? (
                  <Link key={proof.value} href={proof.href} aria-label={`${proof.value}: ${proof.description}`} className={`${className} transition-colors hover:border-white/20`}>
                    {content}
                  </Link>
                ) : (
                  <div key={proof.value} className={className}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
