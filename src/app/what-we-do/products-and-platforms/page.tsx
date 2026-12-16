import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProductsHero from "@/components/practices/products-and-platforms/ProductsHero";
import WhatWeBuildProductsSection from "@/components/practices/products-and-platforms/WhatWeBuildProductsSection";
import HowWeRunItSection from "@/components/practices/products-and-platforms/HowWeRunItSection";
import ProofWeBuildCardSection from "@/components/practices/products-and-platforms/ProofWeBuildCardSection";
import RestOfTheTeamSection from "@/components/practices/products-and-platforms/RestOfTheTeamSection";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products and Platforms | Neukleos",
  description:
    "Apps, portals, marketplaces and membership products built and run by one team.",
};

export default function ProductsAndPlatformsPage() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <ProductsHero />
        <WhatWeBuildProductsSection />
        <HowWeRunItSection />
        <ProofWeBuildCardSection />
        <RestOfTheTeamSection />
        <CtaBannerSection />
        <Footer />
      </main>
    </div>
  );
}
