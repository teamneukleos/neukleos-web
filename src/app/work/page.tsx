import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import WorkPageContent from "@/components/work/WorkPageContent";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Work | Neukleos",
  description: "Work that moved a number.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar activeLink="Work" solidBackground />
      <main>
        <WorkPageContent />
        <CtaBannerSection />
        <Footer />
      </main>
    </div>
  );
}
