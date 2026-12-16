import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WritingPageContent from "@/components/writing/WritingPageContent";

export const metadata: Metadata = {
  title: "Writing | Neukleos",
  description: "What we learn putting AI to work in real businesses, written by the people who did it.",
};

export default function WritingPage() {
  return (
    <>
      <Navbar activeLink="Writing" solidBackground />
      <WritingPageContent />
      <Footer />
    </>
  );
}
