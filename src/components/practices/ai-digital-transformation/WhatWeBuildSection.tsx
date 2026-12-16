import { SystemIconList, type SystemIconName } from "./SystemIcon";

const capabilities: {
  title: string;
  description: string;
  icons: readonly (SystemIconName | null)[];
}[] = [
  {
    title: "Orders and support on WhatsApp",
    description:
      "Customers ask, order and pay in a chat. Stock and records update as it happens.",
    icons: ["whatsapp", "sheets", "gmail"],
  },
  {
    title: "Claims and requests, end to end",
    description:
      "AI reads each request, checks policy and history, resolves most and passes the rest to the right person.",
    icons: ["saleforce", "oracle", "slack"],
  },
  {
    title: "Documents read for you",
    description:
      "KYC files, invoices and contracts checked, filed and flagged in minutes instead of days.",
    icons: ["sap", "outlook", "gmail"],
  },
  {
    title: "Scheduling and dispatch",
    description:
      "Visits booked, routed and confirmed with the customer without a call centre in the middle.",
    icons: ["whatsapp", "map", "hubspot"],
  },
  {
    title: "Answers for your own team",
    description:
      "Policies, prices and procedures your staff can ask about in plain words and trust the answer.",
    icons: ["teams", "slack", "notion"],
  },
  {
    title: "Reports that write themselves",
    description:
      "The numbers leadership asks for every Monday, pulled, checked and explained before anyone logs in.",
    icons: ["excel", null, "sheets"],
  },
];

export default function WhatWeBuildSection() {
  return (
    <section aria-labelledby="what-we-build-heading" className="bg-black text-white">
      <div className="mx-auto max-w-[1380px] px-6 pb-24 pt-10 lg:px-8 lg:pb-32 lg:pt-14">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <h2
            id="what-we-build-heading"
            className="text-3xl font-normal leading-[1.15] tracking-[-0.025em] sm:text-4xl lg:text-[44px]"
          >
            <span className="block text-white">What we build</span>
            <span className="block text-[#7A7A80]">Into the systems you already run</span>
          </h2>
          <p className="max-w-[310px] pb-0 text-[12.5px] leading-[1.55] text-[#8E8E93] sm:text-[13px] lg:pb-1">
            Each one starts with a single process and grows from there. Nothing ripped out, nobody
            retrained on new software.
          </p>
        </div>

        <ul className="divide-y divide-white/[0.10] border-t border-white/[0.10]">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="grid grid-cols-1 items-start gap-3 py-6 lg:grid-cols-[1.2fr_1.45fr_auto] lg:items-center lg:gap-8 lg:py-8"
            >
              <h3 className="text-[20px] font-normal tracking-[-0.015em] text-white sm:text-[22px] lg:text-[23px]">
                {capability.title}
              </h3>
              <p className="max-w-[400px] text-[12.5px] leading-[1.55] text-[#8E8E93] sm:text-[13px]">
                {capability.description}
              </p>
              <SystemIconList icons={capability.icons} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
