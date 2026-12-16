import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CreativeHero from "@/components/practices/creative-technology-and-content/CreativeHero";
import SelectedWorkGridSection from "@/components/practices/creative-technology-and-content/SelectedWorkGridSection";
import WhatStudioMakesSection from "@/components/practices/creative-technology-and-content/WhatStudioMakesSection";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Creative Technology and Content | Neukleos",
  description:
    "Our studio makes AR, 3D, film and interactive work with AI in the toolkit. Ideas first, then the craft to make them real.",
};

export default function CreativeTechnologyAndContentPage() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <CreativeHero />
        <SelectedWorkGridSection />
        <WhatStudioMakesSection />
        <CtaBannerSection />
        <Footer />
      </main>
    </div>
  );
}
