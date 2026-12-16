import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactProcessSection from "@/components/contact/ContactProcessSection";
import ContactFaqSection from "@/components/contact/ContactFaqSection";

export const metadata: Metadata = {
  title: "Talk to us | Neukleos",
  description: "Tell us what’s slowing you down. A partner replies within one working day.",
};

export default function ContactPage() {
  return (
    <div className="relative scroll-smooth bg-black text-[#F5F5F7]">
      <div className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </div>
      <main>
        <ContactHero />
        <ContactFormSection />
        <ContactProcessSection />
        <ContactFaqSection />
      </main>
      <Footer />
    </div>
  );
}
