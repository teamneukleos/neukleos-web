import { SECTOR_CAPABILITIES } from "@/data/sectors";

export default function SectorCapabilitiesStrip() {
  return (
    <section className="bg-black px-6 py-16 text-left lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:gap-10">
        <h2 className="text-[34px] font-normal leading-[1.12] tracking-[-0.02em] sm:text-[42px] lg:text-[48px] lg:leading-[56px]">
          <span className="block text-[#F5F5F7]">One team, five ways to grow</span>
          <span className="block text-[#6E6F77]">Every sector below draws on the same five</span>
        </h2>
        <div className="grid grid-cols-1 border-t border-[#1C1C21] sm:grid-cols-2 lg:grid-cols-5">
          {SECTOR_CAPABILITIES.map((capability, index) => (
            <div
              key={capability.title}
              className={`flex flex-col gap-3 border-[#1C1C21] pt-6 sm:px-5 sm:pb-4 lg:min-h-[206px] lg:pt-7 ${
                index % 2 === 0 ? "sm:pl-0" : ""
              } ${index < SECTOR_CAPABILITIES.length - 1 ? "lg:border-r lg:pr-6" : "lg:pl-6"} ${
                index > 0 && index % 2 === 0 ? "sm:border-l sm:pl-5 lg:border-l-0" : ""
              } ${index > 1 ? "sm:border-t" : ""} lg:border-t-0`}
            >
              <h3 className="max-w-[220px] text-[20px] font-normal leading-[1.25] text-[#F5F5F7] lg:text-[21px] lg:leading-[26px]">{capability.title}</h3>
              <p className="max-w-[230px] text-[14px] leading-[1.5] text-[#9A9BA3] sm:text-[15px] sm:leading-[22px]">{capability.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
