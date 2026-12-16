import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import GrowthHero from "@/components/practices/growth-performance-marketing/GrowthHero";
import WhereMoneyGoesSection from "@/components/practices/growth-performance-marketing/WhereMoneyGoesSection";
import WhatWeBuildMarketingSection from "@/components/practices/growth-performance-marketing/WhatWeBuildMarketingSection";
import SpendWhereItSellsSection from "@/components/home/SpendWhereItSellsSection";
import SalesAttributionSection from "@/components/practices/growth-performance-marketing/SalesAttributionSection";
import PartnersSection from "@/components/home/PartnersSection";
import RestOfTheTeamSection from "@/components/practices/growth-performance-marketing/RestOfTheTeamSection";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Growth and Performance Marketing | Neukleos",
  description:
    "Campaigns that learn while they run. We rebuild briefs, testing, launches and reporting with AI.",
};

export default function GrowthAndPerformanceMarketingPage() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <GrowthHero />
        <WhereMoneyGoesSection />
        <WhatWeBuildMarketingSection />
        <SpendWhereItSellsSection />
        <SalesAttributionSection />
        <PartnersSection />
        <RestOfTheTeamSection />
        <CtaBannerSection />
        <Footer />

      </main>
    </div>
  );
}
