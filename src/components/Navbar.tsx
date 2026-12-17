"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "./navigation/ChevronDown";
import WhatWeDoAccordion from "./navigation/WhatWeDoAccordion";
import WhatWeDoMenu from "./navigation/WhatWeDoMenu";
import { AUDIT_HREF } from "./navigation/practices";
import { useContactHref } from "./navigation/useContactHref";

// Paper page names. Confirm before launch.
// "What we do" is not listed: it opens the mega-menu instead of a page.
const NAV_LINKS = [
  { label: "Work", href: "/work", hasMenu: false },
  // No /products index page exists; Woosh is the only product page so far.
  { label: "Products", href: "/products/woosh", hasMenu: true },
  { label: "Writing", href: "/writing", hasMenu: false },
  { label: "About", href: "/about", hasMenu: false },
];


const TRY_WOOSH_HREF = "/products/woosh";

const HOVER_CLOSE_DELAY = 200;

export default function Navbar({
  activeLink,
  solidBackground = false,
}: {
  activeLink?: string;
  solidBackground?: boolean;
}) {
  const TALK_TO_US_HREF = useContactHref();
  const auditHref = useContactHref(AUDIT_HREF);
  // Only one panel is open at a time: the mobile drawer or the mega-menu.
  const [panel, setPanel] = useState<"drawer" | "mega" | null>(null);
  const [focusMenu, setFocusMenu] = useState(false);
  const menuOpen = panel !== null;
  const megaOpen = panel === "mega";

  const megaButtonRef = useRef<HTMLButtonElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  // A menu opened by hover closes when the pointer leaves; a click pins it.
  const openedByHover = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    setPanel(null);
  };

  const openMega = ({ hover = false, focus = false } = {}) => {
    clearTimeout(closeTimer.current);
    openedByHover.current = hover;
    setFocusMenu(focus);
    setPanel("mega");
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanel(null);
      // Return focus to whichever menu button is visible at this width.
      const desktop = megaButtonRef.current;
      (desktop?.offsetParent ? desktop : hamburgerRef.current)?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const navLinkColor = megaOpen
    ? "text-[#9A9BA3] hover:text-white"
    : activeLink
      ? "text-white/70 hover:text-white"
      : "text-white";

  return (
    <header className="relative z-50 w-full">
      {/* Dims the page; sits behind the bar and menu. Clicking it closes. */}
      {megaOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 -z-10 hidden bg-black/60 md:block"
        />
      )}

      <div
        onPointerEnter={() => clearTimeout(closeTimer.current)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && megaOpen && openedByHover.current) {
            closeTimer.current = setTimeout(() => setPanel(null), HOVER_CLOSE_DELAY);
          }
        }}
        onBlur={(e) => {
          // Tabbing out of the open mega-menu closes it.
          if (megaOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeMenu();
        }}
      >
        <nav
          aria-label="Main"
          className={`flex h-[88px] items-center justify-between gap-6 border-b border-white/[0.12] px-6 transition-colors lg:px-14 ${
            megaOpen || solidBackground ? "bg-[#050505]" : ""
          }`}
        >
          {/* Left: logo */}
          <Link
            href="/"
            aria-label="Neukleos home"
            onClick={closeMenu}
            className="flex h-10 w-[111px] shrink-0 items-center"
          >
            <Image
              src="/images/logo.png"
              alt="Neukleos"
              width={111}
              height={40}
              priority
              className="h-full w-full object-contain object-left"
            />
          </Link>

          {/* Centre: main navigation (desktop) */}
          <ul className="hidden items-center gap-9 lg:flex">
            <li>
              <button
                ref={megaButtonRef}
                type="button"
                aria-expanded={megaOpen}
                aria-controls="what-we-do-menu"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && !megaOpen) openMega({ hover: true });
                }}
                onClick={(e) => {
                  if (megaOpen && !openedByHover.current) closeMenu();
                  // detail is 0 when the click came from the keyboard
                  else openMega({ focus: e.detail === 0 });
                }}
                className={`flex h-full cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 text-[15px] font-medium text-white ${
                  megaOpen ? "border-white" : "border-transparent"
                }`}
              >
                What we do
                <ChevronDown up={megaOpen} />
              </button>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={activeLink === link.label ? "page" : undefined}
                  className={`flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium transition-colors ${
                    activeLink === link.label ? "text-white" : navLinkColor
                  }`}
                >
                  {link.label}
                  {link.hasMenu && <ChevronDown />}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: secondary link, CTA, mobile menu button. The minimum width
              stops the centre links shifting when the open state shrinks these. */}
          <div className="flex shrink-0 items-center justify-end gap-6 lg:min-w-[207px]">
            <Link
              href={TALK_TO_US_HREF}
              onClick={closeMenu}
              className={`hidden whitespace-nowrap text-white sm:block ${
                megaOpen ? "text-[13.5px] font-normal" : "text-[15px] font-normal"
              }`}
            >
              Talk to us
            </Link>
            <Link
              href={TRY_WOOSH_HREF}
              onClick={closeMenu}
              className={`hidden items-center whitespace-nowrap font-medium sm:flex ${
                megaOpen || solidBackground
                  ? "h-10 rounded-lg bg-white px-[18px] text-[15px] text-[#0A0A0A]"
                  : "h-10 rounded-lg bg-white px-[18px] text-[15px] text-[#0A0A0A]"
              }`}
            >
              Try Woosh
            </Link>
            <button
              ref={hamburgerRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={megaOpen ? "what-we-do-menu" : "mobile-menu"}
              onClick={() => setPanel(menuOpen ? null : "drawer")}
              className="flex size-10 items-center justify-center text-white lg:hidden"
            >
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        <div id="what-we-do-menu" hidden={!megaOpen}>
          {megaOpen && <WhatWeDoMenu onNavigate={closeMenu} focusOnOpen={focusMenu} />}
        </div>

        {/* Mobile menu: slides down below the bar, under lg only */}
        <div
          id="mobile-menu"
          hidden={panel !== "drawer"}
          className="absolute inset-x-0 top-full border-t border-white/10 bg-black px-4 pb-6 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col py-2">
            <li>
              <WhatWeDoAccordion onNavigate={closeMenu} />
              {/* Tablet has room for the mega-menu, so it opens that instead */}
              <button
                type="button"
                onClick={() => openMega({ focus: true })}
                className="hidden w-full items-center justify-between py-3 text-[15px] font-medium text-white md:flex"
              >
                What we do
                <ChevronDown />
              </button>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={activeLink === link.label ? "page" : undefined}
                  className={`block py-3 text-[15px] text-white ${
                    activeLink === link.label ? "font-semibold" : "font-medium"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Shown in the bar itself from sm up, so only needed here below sm */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:hidden">
            <Link
              href={TALK_TO_US_HREF}
              onClick={closeMenu}
              className="text-[15px] font-medium text-white"
            >
              Talk to us
            </Link>
            <Link
              href={TRY_WOOSH_HREF}
              onClick={closeMenu}
              className={`flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium text-[#141414] ${
                solidBackground ? "bg-white" : "bg-[#F2F2F2]"
              }`}
            >
              Try Woosh
            </Link>
          </div>
          <Link
            href={auditHref}
            onClick={closeMenu}
            className="mt-4 flex h-12 items-center justify-center rounded-lg bg-white px-6 text-[15px] font-medium text-[#0A0A0A] md:hidden"
          >
            Book an audit
          </Link>
        </div>
      </div>
    </header>
  );
}
