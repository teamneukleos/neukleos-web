"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "what-cookies-are", title: "What cookies are" },
  { id: "cookies-we-use", title: "Cookies we use" },
  { id: "your-choices", title: "Your choices" },
  { id: "contact-us", title: "Contact us" },
] as const;

const cookieRows = [
  {
    type: "Essential",
    description: "Keeps the site secure, remembers your cookie choice and makes the contact form work.",
    retention: "Up to 12 months",
  },
  {
    type: "Analytics",
    description: "Counts visits and shows which pages are read, using Google Analytics, with IP addresses shortened.",
    retention: "Up to 14 months",
  },
  {
    type: "Advertising",
    description: "Measures whether our own ads on Meta and Google led people here, so we spend less on ads that don’t work.",
    retention: "Up to 90 days",
  },
] as const;

export default function CookiesContent() {
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin: "-12% 0px -72% 0px", threshold: [0, 0.1] });

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 pb-24 pt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:px-0 lg:pb-[140px] lg:pt-[72px] xl:grid-cols-[280px_760px] xl:gap-[120px]">
      <aside className="hidden lg:sticky lg:top-28 lg:block">
        <p className="mb-3.5 pb-1.5 text-[14px] leading-5 text-[#9A9BA3]">On this page</p>
        <nav aria-label="Cookie policy sections" className="flex flex-col gap-3.5">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => setActiveId(section.id)}
              aria-current={activeId === section.id ? "location" : undefined}
              className={`text-[15px] leading-5 transition-colors ${activeId === section.id ? "font-medium text-[#F5F5F7]" : "text-[#9A9BA3] hover:text-[#F5F5F7]"}`}
            >
              {section.title}
            </a>
          ))}
        </nav>
      </aside>

      <article className="flex max-w-[760px] flex-col gap-14 text-left">
        <section id="what-cookies-are" className="scroll-mt-28">
          <h2 className="mb-4 text-[25px] leading-[34px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[28px]">What cookies are</h2>
          <p className="text-[16px] leading-7 text-[#C8C9CF] sm:text-[17px]">
            Cookies are small files a website stores in your browser. Some are needed for the site to work. Others help us understand how people use it, so we can make it better. We only set non-essential cookies after you agree to them.
          </p>
        </section>

        <section id="cookies-we-use" className="scroll-mt-28">
          <h2 className="mb-4 text-[25px] leading-[34px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[28px]">Cookies we use</h2>
          <div className="overflow-hidden rounded-xl border border-[#1C1C21]">
            <div className="grid grid-cols-[minmax(88px,0.9fr)_minmax(0,3fr)_minmax(96px,0.9fr)] gap-3 border-b border-[#1C1C21] bg-[#0B0B0E] px-4 py-3.5 text-[12px] leading-5 text-[#9A9BA3] sm:grid-cols-[180px_minmax(0,1fr)_120px] sm:gap-4 sm:px-5 sm:text-[14px]">
              <span>Type</span>
              <span>What it does</span>
              <span>Kept for</span>
            </div>
            <div className="divide-y divide-[#1C1C21]">
              {cookieRows.map((row) => (
                <div key={row.type} className="grid grid-cols-[minmax(88px,0.9fr)_minmax(0,3fr)_minmax(96px,0.9fr)] gap-3 px-4 py-4 text-[12px] leading-5 sm:grid-cols-[180px_minmax(0,1fr)_120px] sm:gap-4 sm:px-5 sm:py-[18px] sm:text-[16px] sm:leading-6">
                  <span className="text-[#F5F5F7]">{row.type}</span>
                  <span className="pr-1 text-[#C8C9CF]">{row.description}</span>
                  <span className="text-[#C8C9CF]">{row.retention}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="your-choices" className="scroll-mt-28">
          <h2 className="mb-4 text-[25px] leading-[34px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[28px]">Your choices</h2>
          <p className="text-[16px] leading-7 text-[#C8C9CF] sm:text-[17px]">
            You can accept or refuse non-essential cookies when you first visit, and change your mind any time from the Cookies link in the footer. You can also block or delete cookies in your browser settings, though some parts of the site may not work as well.
          </p>
        </section>

        <section id="contact-us" className="scroll-mt-28 border-t border-[#1C1C21] pt-8">
          <h2 className="mb-4 text-[25px] leading-[34px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[28px]">Contact us</h2>
          <p className="text-[16px] leading-7 text-[#C8C9CF] sm:text-[17px]">
            Questions about cookies: <a href="mailto:we@neukleos.com" className="underline decoration-white/40 underline-offset-4 hover:text-white">we@neukleos.com</a>. More on how we handle personal data is in our <Link href="/privacy" className="underline decoration-white/40 underline-offset-4 hover:text-white">Privacy Policy</Link>.
          </p>
        </section>
      </article>
    </div>
  );
}
