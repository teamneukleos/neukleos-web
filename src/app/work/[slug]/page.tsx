import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyDetail from "@/components/work/CaseStudyDetail";
import { CASE_STUDY_SLUGS, getCaseStudy } from "@/data/caseStudies";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  return {
    title: study ? `${study.client} Case Study | Neukleos` : "Case Study | Neukleos",
    description: study?.title,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) notFound();

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar activeLink="Work" solidBackground />
      <main>
        <CaseStudyDetail study={study} />
      </main>
      <Footer />
    </div>
  );
}
