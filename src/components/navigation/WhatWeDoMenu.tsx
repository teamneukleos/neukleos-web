"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContactHref } from "./useContactHref";
import { AUDIT_HREF, INDUSTRIES, PRACTICES, WHAT_WE_DO_HREF } from "./practices";

type WhatWeDoMenuProps = {
  /** Called when a link is followed, so the navbar can close the menu. */
  onNavigate: () => void;
  /** Move focus to the first practice on open (keyboard and tablet). */
  focusOnOpen: boolean;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const eyebrow = "text-[14px] font-normal leading-5 text-[#6E6F77]";

/**
 * Mega-menu body, shown from md up. The navbar mounts it only while open,
 * so the preview always starts on the first practice.
 */
export default function WhatWeDoMenu({ onNavigate, focusOnOpen }: WhatWeDoMenuProps) {
  const pathname = usePathname();
  const auditHref = useContactHref(AUDIT_HREF);
  const [activeId, setActiveId] = useState(
    () => PRACTICES.find((practice) => pathname === practice.primaryLink.href)?.id ?? PRACTICES[0].id,
  );
  const active = PRACTICES.find((p) => p.id === activeId) ?? PRACTICES[0];

  return (
    <div className="absolute inset-x-0 top-full hidden border-y border-[#1C1C21] bg-black shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] md:block">
      <div className="flex flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10 lg:px-14 lg:py-10">
        {/* Practices */}
        <div className="w-full lg:w-[560px] lg:shrink-0">
          <p className={`mb-4 ${eyebrow}`}>Four practices, one team</p>
          <ul>
            {PRACTICES.map((practice, index) => {
              const isActive = practice.id === active.id;
              const controlClassName = `group flex w-full items-center justify-between gap-4 border-b px-6 py-5 text-left transition-colors ${focusRing} ${
                isActive
                  ? "rounded-2xl border-transparent bg-[#0F0F12]"
                  : `${index < PRACTICES.length - 1 ? "border-[#16161A]" : "border-transparent"} hover:bg-white/[0.02]`
              }`;
              const controlContent = (
                <>
                  <span className="flex flex-col gap-1">
                    <span
                      className={`block text-[22px] font-normal leading-9 tracking-[-0.02em] transition-colors lg:text-[30px] ${
                        isActive ? "text-[#F5F5F7]" : "text-[#9A9BA3] group-hover:text-white"
                      }`}
                    >
                      {practice.title}
                    </span>
                    <span
                      className={`block text-[15px] leading-[22px] ${
                        isActive ? "text-[#9A9BA3]" : "text-[#6E6F77]"
                      }`}
                    >
                      {practice.subtitle}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[22px] leading-6 text-[#F5F5F7] ${isActive ? "" : "invisible"}`}
                  >
                    →
                  </span>
                </>
              );
              return (
                <li key={practice.id}>
                  {practice.primaryLink.href !== WHAT_WE_DO_HREF ? (
                    <Link
                      href={practice.primaryLink.href}
                      aria-current={pathname === practice.primaryLink.href ? "page" : undefined}
                      onClick={onNavigate}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setActiveId(practice.id);
                      }}
                      onFocus={() => setActiveId(practice.id)}
                      autoFocus={focusOnOpen && index === 0}
                      className={controlClassName}
                    >
                      {controlContent}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-pressed={practice.id === active.id}
                      aria-controls="practice-preview"
                      autoFocus={focusOnOpen && index === 0}
                      onClick={() => setActiveId(practice.id)}
                      onFocus={() => setActiveId(practice.id)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setActiveId(practice.id);
                      }}
                      className={controlClassName}
                    >
                      {controlContent}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Preview of the selected practice */}
        <div
          id="practice-preview"
          className="flex min-w-0 w-full flex-col overflow-hidden rounded-[20px] border border-[#1C1C21] bg-linear-to-b from-[#0B0B0E] to-[#060607] lg:flex-1"
        >
          <div className="relative flex h-[250px] shrink-0 items-center justify-center border-b border-[#16161A]">
            {/* All four previews stay mounted, so switching never flashes. */}
            {PRACTICES.map(({ id, image }) => (
              <Image
                key={id}
                src={image.src}
                alt=""
                width={image.src.endsWith(".svg") ? 336 : undefined}
                height={image.src.endsWith(".svg") ? 240 : undefined}
                fill={!image.src.endsWith(".svg")}
                sizes="(min-width: 1024px) 336px, 50vw"
                loading="eager"
                className={`transition-opacity duration-200 ${
                  image.src.endsWith(".svg")
                    ? "h-[240px] w-[336px] object-contain"
                    : `${image.className} object-center`
                } ${id === active.id ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="flex flex-col gap-5 px-7 pt-6 pb-7">
            <p className="text-[40px] font-normal leading-[44px] tracking-[-0.03em] text-[#F5F5F7]">
              {active.headline}
            </p>
            <p className="text-[15px] leading-[22px] text-[#9A9BA3]">{active.description}</p>
            <div className="flex items-center gap-7 text-[15px] leading-5 text-[#F5F5F7]">
              {[active.primaryLink, active.secondaryLink].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={onNavigate}
                  className={`underline decoration-1 underline-offset-[5px] transition hover:text-neutral-300 ${focusRing}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sectors and stack */}
        <div className="w-full lg:w-[220px] lg:shrink-0">
          <Link
            href="/who-we-work-with"
            onClick={onNavigate}
            className={`mb-5 block transition-colors hover:text-white ${eyebrow}`}
          >
            Who we work with
          </Link>
          <ul className="flex flex-col gap-4">
            {INDUSTRIES.map((industry) => (
              <li key={industry} className="text-[17px] leading-[22px] text-[#F5F5F7]">
                <Link href="/who-we-work-with" onClick={onNavigate} className={`hover:text-white ${focusRing}`}>
                  {industry}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`mt-10 mb-5 ${eyebrow}`}>Built on</p>
          <p className="text-[15px] leading-6 text-[#9A9BA3]">
            OpenAI, Google, Meta, Salesforce, SAP and your own cloud
          </p>
        </div>
      </div>

      {/* Utility strip */}
      <div className="flex items-center justify-between gap-4 border-t border-[#1C1C21] bg-[#060607] px-6 py-5 lg:px-14">
        <p className="max-w-[797px] text-[15px] leading-5 text-[#9A9BA3]">
          Not sure where to start? We map one process with your team and show you the three changes
          worth making first.
        </p>
        <Link
          href={auditHref}
          onClick={onNavigate}
          className={`shrink-0 rounded-lg bg-[#F5F5F7] px-[18px] py-[11px] text-[15px] font-medium leading-5 text-black transition hover:bg-neutral-200 ${focusRing}`}
        >
          Book an audit
        </Link>
      </div>
    </div>
  );
}
