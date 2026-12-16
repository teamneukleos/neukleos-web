import Image from "next/image";
import { SECTORS } from "@/data/sectors";

export default function SectorsHeroSection() {
  return (
    <section className="bg-black px-6 pb-20 pt-24 text-left lg:px-8 lg:pb-20 lg:pt-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <header className="flex flex-col gap-7">
          <p className="text-[14px] leading-5 text-[#6E6F77]">Who we work with</p>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-16">
            <h1 className="max-w-[760px] text-[48px] font-normal leading-[1.02] tracking-[-0.045em] text-[#F5F5F7] sm:text-[64px] lg:text-[88px] lg:leading-[88px]">
              <span className="block">Every sector grows</span>
              <span className="block">differently</span>
            </h1>
            <p className="max-w-[380px] shrink-0 text-[16px] leading-[1.55] text-[#9A9BA3] sm:text-[17px] sm:leading-[26px]">
              Banking, education, FMCG, real estate, agencies and small businesses. Different customers, different bottlenecks, the same team building what moves the numbers.
            </p>
          </div>
        </header>

        <nav aria-label="Sectors" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              aria-label={`${sector.title}: ${sector.tileDescription}`}
              className="group relative aspect-[389/300] overflow-hidden rounded-[20px] bg-[#141418] transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src={sector.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 389px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ objectPosition: sector.imagePosition }}
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,#000000d9_100%)]" />
              <span className="absolute inset-x-5 bottom-5 flex flex-col gap-1">
                <span className="text-[24px] font-normal leading-7 tracking-[-0.02em] text-[#F5F5F7]">{sector.title}</span>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px] leading-5 text-[#C9CAD0]">{sector.tileDescription}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
