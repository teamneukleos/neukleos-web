import PartnerIcon from "./PartnerIcon";
import { PARTNERS } from "./partners";

export default function PartnersSection() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="border-b border-[#1C1C21] bg-black text-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-[22px] lg:flex-row lg:items-center lg:gap-14 lg:px-14">
        <h2
          id="partners-heading"
          className="w-[220px] shrink-0 text-[13px] font-normal leading-[18px]"
        >
          <span className="block text-[#F5F5F7]">Official partners of</span>
          <span className="block text-[#8E8E93]">
            the platforms your customers use
          </span>
        </h2>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-6">
          {PARTNERS.map((partner) => (
            <li key={partner.name} className="flex items-center gap-[10px]">
              <PartnerIcon icon={partner.icon} />
              <span className="whitespace-nowrap">
                <span className="block text-[13px] font-medium leading-4 text-[#F5F5F7]">
                  {partner.name}
                </span>
                <span className="block text-[10px] leading-[14px] text-[#8E8E93]">
                  {partner.tier}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
