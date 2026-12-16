"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "./ChevronDown";
import { INDUSTRIES, PRACTICES } from "./practices";

/** "What we do" inside the mobile drawer (below md). */
export default function WhatWeDoAccordion({ onNavigate }: { onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="mobile-what-we-do"
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between py-3 text-[15px] font-medium text-white"
      >
        What we do
        <ChevronDown up={expanded} />
      </button>

      <div id="mobile-what-we-do" hidden={!expanded} className="pb-4">
        <ul className="border-l border-white/10 pl-4">
          {PRACTICES.map((practice) => (
            <li key={practice.id}>
              <Link
                href={practice.primaryLink.href}
                onClick={onNavigate}
                aria-current={pathname === practice.primaryLink.href ? "page" : undefined}
                className="block py-2.5"
              >
                <span className="block text-[15px] text-white">
                  {practice.title}
                  {pathname === practice.primaryLink.href && <span className="sr-only"> (current page)</span>}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-[#8E8E93]">
                  {practice.subtitle}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/who-we-work-with" onClick={onNavigate} className="mb-3 mt-5 block text-[11.5px] text-[#7A7A80] transition-colors hover:text-white">
          Who we work with
        </Link>
        <ul className="flex flex-wrap gap-2">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry}
              className="rounded-full border border-white/[0.12] px-3 py-1.5 text-[12px] text-white/90"
            >
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
