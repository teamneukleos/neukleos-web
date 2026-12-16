import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import SectorCapabilitiesStrip from "@/components/sectors/SectorCapabilitiesStrip";
import SectorShowcaseBlock from "@/components/sectors/SectorShowcaseBlock";
import SectorsHeroSection from "@/components/sectors/SectorsHeroSection";
import { SECTORS } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Who We Work With | Neukleos",
  description: "How Neukleos helps banking, education, FMCG, real estate, agencies and small businesses grow.",
};

export default function WhoWeWorkWithPage() {
  return (
    <div className="min-h-screen scroll-smooth bg-black text-[#F5F5F7]">
      <Navbar solidBackground />
      <main>
        <SectorsHeroSection />
        <SectorCapabilitiesStrip />
        {SECTORS.map((sector) => <SectorShowcaseBlock key={sector.id} sector={sector} />)}
        <CtaBannerSection />
      </main>
      <Footer />
    </div>
  );
}
