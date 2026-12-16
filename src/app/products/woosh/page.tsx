import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowWooshWorksSection from "@/components/products/woosh/HowWooshWorksSection";
import WooshMetricsStrip from "@/components/products/woosh/WooshMetricsStrip";
import WooshHero from "@/components/products/woosh/WooshHero";
import CreatorEarningsSection from "@/components/products/woosh/CreatorEarningsSection";
import WooshPricingSection from "@/components/products/woosh/WooshPricingSection";
import StudioTeaserSection from "@/components/products/woosh/StudioTeaserSection";

export const metadata: Metadata = {
  title: "Woosh | Neukleos",
  description:
    "Find creators, brief them, approve their work and see what each video sells with Woosh.",
};

export default function WooshPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar activeLink="Products" solidBackground />
      <main>
        <WooshHero />
        <HowWooshWorksSection />
        <WooshMetricsStrip />
        <CreatorEarningsSection />
        <WooshPricingSection />
        <StudioTeaserSection />
      </main>
      <Footer />
    </div>
  );
}
