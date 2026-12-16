import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkSoFarSection from "@/components/home/WorkSoFarSection";
import AboutHero from "@/components/about/AboutHero";
import AboutOriginSection from "@/components/about/AboutOriginSection";
import AboutRulesSection from "@/components/about/AboutRulesSection";
import AboutTeamSection from "@/components/about/AboutTeamSection";
import AboutValuesSection from "@/components/about/AboutValuesSection";
import AboutOfficesSection from "@/components/about/AboutOfficesSection";

export const metadata: Metadata = {
  title: "About | Neukleos",
  description: "Strategists, engineers, analysts and creatives in Lagos and London. We put AI to work inside real businesses.",
};

const aboutMetrics = [
  { stat: "3.4x", description: "more digital banking product leads", client: "Union Bank" },
  { stat: "62%", description: "more qualified admissions enquiries", client: "Greensprings School" },
  { stat: "4.8m", description: "engagements across digital and campus activations", client: "Supa Komando" },
  { stat: "47%", description: "lift in qualified purchase intent", client: "Haier Thermocool" },
];

export default function AboutPage() {
  return (
    <div className="relative scroll-smooth bg-black text-[#F5F5F7]">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar activeLink="About" />
      </div>
      <main>
        <AboutHero />
        <AboutOriginSection />
        <AboutRulesSection />
        <WorkSoFarSection items={aboutMetrics} variant="about" />
        <AboutTeamSection />
        <AboutValuesSection />
        <AboutOfficesSection />
      </main>
      <Footer />
    </div>
  );
}
