import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import PartnersSection from "@/components/home/PartnersSection";
import OutcomesSection from "@/components/home/OutcomesSection";
import ProcessTransformationSection from "@/components/home/ProcessTransformationSection";
import SpendWhereItSellsSection from "@/components/home/SpendWhereItSellsSection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import HaierCaseStudySection from "@/components/home/HaierCaseStudySection";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import WorkSoFarSection from "@/components/home/WorkSoFarSection";
import WritingSection from "@/components/home/WritingSection";
import CtaBannerSection from "@/components/home/CtaBannerSection";

export default function Home() {
  return (
    <div className="relative">
      {/* The navbar overlays the hero so they share one background. */}
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <HeroSection />
        <PartnersSection />
        <OutcomesSection />
        <ProcessTransformationSection />
        <SpendWhereItSellsSection />
        <WhatWeDoSection />
        <HaierCaseStudySection />
        {/* Anchor for the "How we work" links in the mega-menu */}
        <div id="how-we-work">
          <HowWeWorkSection />
        </div>
        <WorkSoFarSection />
        <WritingSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
