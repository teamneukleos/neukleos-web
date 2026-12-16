import Image from "next/image";

export type Agent = {
  name: string;
  role: string;
  subtitle: string;
  timestamp: string;
  message: string;
  actions: [string, string];
  avatarSrc: string;
  accent: string;
};

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <article
      aria-label={`Illustrative message from ${agent.name}`}
      className={`flex w-full flex-col gap-3 rounded-[20px] border border-white/[0.12] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl ${agent.accent}`}
    >
      <header className="flex items-center gap-[11px]">
        <div className="relative size-10 shrink-0">
          <Image src={agent.avatarSrc} alt="" aria-hidden="true" width={40} height={40} className="size-10 rounded-full object-cover" />
          <span aria-hidden="true" className="absolute -bottom-[1px] -right-[1px] size-[11px] rounded-full border-2 border-[#0C0C10] bg-[#3DDC84]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline gap-1.5">
            <span className="text-[14px] font-semibold leading-[17px] text-[#F5F5F7]">
              {agent.name}
            </span>
            <span className="text-[14px] leading-[17px] text-[#9A9BA3]">· {agent.role}</span>
          </p>
          <p className="mt-[2px] truncate text-[11.5px] leading-[14px] text-[#7C7D85]">
            {agent.subtitle}
          </p>
        </div>
        <p className="shrink-0 self-start text-[11.5px] leading-[14px] text-[#7C7D85]">
          {agent.timestamp}
        </p>
      </header>

      <p className="text-[14px] leading-[20px] text-[#F5F5F7E6]">
        {agent.message}
      </p>

      {/* Illustrative only: these are not real controls. */}
      <div className="flex gap-2">
        {agent.actions.map((action, i) => (
          <span
            key={action}
            className={
              i === 0
                ? "inline-flex h-8 items-center justify-center rounded-[10px] bg-[#F5F5F7] px-[14px] text-[12.5px] font-semibold leading-4 text-black"
                : "inline-flex h-8 items-center justify-center rounded-[10px] border border-white/[0.10] bg-white/[0.08] px-[14px] text-[12.5px] font-medium leading-4 text-[#F5F5F7]"
            }
          >
            {action}
          </span>
        ))}
      </div>
    </article>
  );
}
