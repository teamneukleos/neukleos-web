import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrivacyContent from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Neukleos",
  description: "How Neukleos collects, uses and protects information when you visit this site, contact us or work with us.",
};

const policyLinks = [
  { title: "Privacy Policy", href: "/privacy", active: true },
  { title: "Terms and Conditions", href: "/terms", active: false },
  { title: "Cookie Policy", href: "/cookies", active: false },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-[#F5F5F7]">
      <Navbar solidBackground />
      <main>
        <header className="border-b border-[#1C1C21] px-6 pb-12 pt-16 sm:pb-14 sm:pt-20 lg:px-0 lg:pb-16 lg:pt-[120px]">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col gap-6">
              <p className="text-[15px] leading-5 text-[#9A9BA3]">Legal</p>
              <h1 className="text-[52px] leading-[1.02] tracking-[-0.045em] text-[#F5F5F7] sm:text-[68px] lg:text-[88px] lg:leading-[88px]">Privacy Policy</h1>
              <p className="max-w-[720px] text-[17px] leading-[27px] text-white/80 sm:text-[18px] sm:leading-[29px] lg:text-[19px]">
                How Neukleos collects, uses and protects information when you visit this site, contact us or work with us.
              </p>
            </div>
            <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <nav aria-label="Legal policies" className="flex flex-wrap items-center gap-2">
                {policyLinks.map((item) => (
                  <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined} className={`inline-flex h-10 items-center rounded-lg border px-4 text-[15px] leading-5 transition ${item.active ? "border-transparent bg-[#F5F5F7] font-medium text-black" : "border-[#2A2A30] text-[#F5F5F7] hover:border-[#3A3A42] hover:text-white"}`}>
                    {item.title}
                  </Link>
                ))}
              </nav>
              <p className="shrink-0 text-[14px] leading-5 text-[#9A9BA3]">Last updated 12 December 2026</p>
            </div>
          </div>
        </header>
        <PrivacyContent />
      </main>
      <Footer />
    </div>
  );
}
