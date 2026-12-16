import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OperationsHero from "@/components/practices/ai-digital-transformation/OperationsHero";
import WhereHoursGoSection from "@/components/practices/ai-digital-transformation/WhereHoursGoSection";
import WhatWeBuildSection from "@/components/practices/ai-digital-transformation/WhatWeBuildSection";
import ProcessTransformationSection from "@/components/home/ProcessTransformationSection";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import RestOfTheTeamSection from "@/components/practices/ai-digital-transformation/RestOfTheTeamSection";

export const metadata: Metadata = {
  title: "AI and Digital Transformation | Neukleos",
  description:
    "Faster operations that never lose a customer. We rebuild slow, manual business processes with AI inside the tools your team already uses.",
};

export default function AiDigitalTransformationPage() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <OperationsHero />
        <WhereHoursGoSection />
        <WhatWeBuildSection />
        <ProcessTransformationSection />
        <HowWeWorkSection />
        <RestOfTheTeamSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
