import Image from "next/image";
import { integrations } from "./integrations";

// Set `ready` to true once the Paper export is at the path below.
// Update width/height to the exported artwork's real pixel dimensions.
const ILLUSTRATION = {
  src: "/images/home/process-transformation.svg",
  width: 1200,
  height: 721,
};

const kpis = [
  { value: "18× faster", label: "from request to resolution" },
  { value: "82%", label: "resolved without a hand-off" },
  { value: "0", label: "claims lost between desks" },
  { value: "100%", label: "of decisions logged for audit" },
];

export default function ProcessTransformationSection() {
  return (
    <section className="bg-black">
      <div className="mx-auto max-w-[1200px] px-6 pb-20 pt-20 lg:px-0 lg:pb-[140px] lg:pt-[100px]">
        {/* Band 1 — Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">
              We don&apos;t add AI. We rebuild the process.
            </span>
            <span className="block text-[#7A7A80]">
              What a claims process looks like before and after
            </span>
          </h2>
          <span className="self-start pb-1 text-[13px] font-normal text-[#A3A3A8] md:self-end">
            Illustrative example
          </span>
        </div>

        {/* Band 2 — Before / After showcase */}
        <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050507] p-4 sm:p-6">
          {/* Before */}
          <div className="z-10 mb-4 lg:absolute lg:bottom-10 lg:left-10">
            <p className="text-[13px] font-medium text-[#737373]">Before</p>
            <p className="text-5xl font-normal leading-none tracking-[-0.03em] text-[#7A7A80] sm:text-6xl lg:text-[72px]">
              3 days
            </p>
            <p className="mt-2.5 max-w-[260px] text-[12.5px] text-[#737373] sm:text-[13px]">
              6 desks, 4 hand-offs, 1 in 5 claims sent back
            </p>
          </div>

          {/* Illustration slot: scrolls horizontally on small screens so labels stay legible */}
          <div className="w-full min-w-0 overflow-x-auto lg:max-w-[860px] lg:overflow-visible">
            <div className="min-w-[640px] lg:min-w-0">
              <Image
                src={ILLUSTRATION.src}
                alt="Isometric before and after claims process, from a manual queue to an AI-supported workflow"
                width={ILLUSTRATION.width}
                height={ILLUSTRATION.height}
                className="h-auto w-full"
                sizes="(min-width: 1200px) 1200px, 100vw"
              />
            </div>
          </div>

          {/* After */}
          <div className="z-10 mt-4 self-end text-right lg:absolute lg:right-10 lg:top-8 lg:self-auto">
            <p className="text-[13px] font-medium text-[#60A5FA]">After</p>
            <p className="text-5xl font-normal leading-none tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px]">
              4 hours
            </p>
            <p className="ml-auto mt-2.5 max-w-[280px] text-[12.5px] text-[#8E8E93] sm:text-[13px]">
              4 steps, 2 run by AI, your team sees only exceptions
            </p>
          </div>
        </div>

        {/* Band 3 — KPIs */}
        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0B0B0D] px-6 py-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.value}>
                <p className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px]">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[13px] text-[#7A7A80]">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 4 — Integrations */}
        <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-xl border border-white/[0.08] bg-[#0B0B0D] px-6 py-6 lg:flex-row lg:items-center lg:px-8">
          <p className="text-[13px] text-[#8E8E93]">
            Built into the systems
            <br />
            and AI you already run
          </p>
          <ul className="flex flex-wrap items-center gap-5 sm:gap-6">
            {integrations.map((item) => (
              <li key={item.name} className="flex items-center">
                <Image
                  src={item.src}
                  alt={item.name}
                  width={96}
                  height={24}
                  className="h-5 w-auto opacity-80 brightness-0 invert sm:h-6"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
