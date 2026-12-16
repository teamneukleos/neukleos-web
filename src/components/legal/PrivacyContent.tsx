"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  {
    id: "who-we-are", title: "Who we are", paragraphs: [
      "Neukleos is a growth and transformation company with offices at 2 Reverend Ogunbiyi Street, Ikeja GRA, Lagos, Nigeria, and 86–90 Paul Street, London EC2A 4NE. We are the data controller for information collected through this website. When we work on a client project, we usually act as a processor on that client’s instructions, under a separate data processing agreement.",
    ],
  },
  {
    id: "what-we-collect", title: "What we collect", paragraphs: [
      "Information you give us: your name, work email, phone or WhatsApp number, company, budget range, and anything you tell us about your project.",
      "Information collected when you use the site: device and browser type, pages visited, the site that sent you here, approximate location from your IP address, and cookie data. Our Cookie Policy explains this in detail.",
    ],
  },
  {
    id: "how-we-use-it", title: "How we use it", bullets: [
      "To reply to your enquiry and prepare a proposal.",
      "To deliver and manage the work we do for clients.",
      "To improve this website, our writing and our campaigns.",
      "To send business updates where you’ve agreed to them. You can opt out at any time.",
      "To keep our systems secure and meet our legal obligations.",
    ],
  },
  {
    id: "ai-and-your-data", title: "AI and your data", paragraphs: [
      "We use AI models in our work. We only use providers and settings under which your data is not used to train their models, and we run client work on the client’s own cloud wherever we can. We never use enquiries sent through this site to train any model.",
    ],
  },
  {
    id: "legal-basis", title: "Legal basis", paragraphs: [
      "We process personal data under the Nigeria Data Protection Act 2023 and, for UK visitors and clients, the UK GDPR. We rely on your consent, on the need to perform a contract with you, on our legitimate interest in running and improving our business, and on legal obligations.",
    ],
  },
  {
    id: "who-we-share-it-with", title: "Who we share it with", paragraphs: [
      "We do not sell personal information. We share it only with service providers who help us run the site, analytics, email and client work, under contract and for agreed purposes; with professional advisers; and with authorities where the law requires it.",
    ],
  },
  {
    id: "international-transfers", title: "International transfers", paragraphs: [
      "Our teams in Lagos and London share information to serve you, and some providers store data outside Nigeria and the UK. When data leaves either country, we use the safeguards each law requires, such as approved contract clauses.",
    ],
  },
  {
    id: "security-and-retention", title: "Security and retention", paragraphs: [
      "We protect information with access controls, encryption in transit and regular reviews. No online system is completely secure, but we work to keep risk low. We keep enquiry data for up to two years after we last hear from you, and client records for as long as our contracts and the law require.",
    ],
  },
  {
    id: "your-rights", title: "Your rights", paragraphs: [
      "You can ask to see, correct, delete or move your data, object to how we use it, restrict it, or withdraw consent. Write to us and we’ll respond within the time the law sets. You can also complain to the Nigeria Data Protection Commission or the UK Information Commissioner’s Office.",
    ],
  },
  {
    id: "contact-us", title: "Contact us", paragraphs: [
      "Questions about this policy or your data: we@neukleos.com, or write to either office above.",
    ],
  },
] as const;

export default function PrivacyContent() {
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin: "-12% 0px -72% 0px", threshold: [0, 0.1] });

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 pb-24 pt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:px-0 lg:pb-[140px] lg:pt-[72px] xl:grid-cols-[280px_760px] xl:gap-[120px]">
      <aside className="hidden lg:sticky lg:top-28 lg:block">
        <p className="mb-3.5 pb-1.5 text-[14px] leading-5 text-[#9A9BA3]">On this page</p>
        <nav aria-label="Privacy policy sections" className="flex flex-col gap-3.5">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} onClick={() => setActiveId(section.id)} aria-current={activeId === section.id ? "location" : undefined} className={`text-[15px] leading-5 transition-colors ${activeId === section.id ? "font-medium text-[#F5F5F7]" : "text-[#9A9BA3] hover:text-[#F5F5F7]"}`}>
              {section.title}
            </a>
          ))}
        </nav>
      </aside>

      <article className="flex max-w-[760px] flex-col gap-14 text-left">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28">
            <h2 className="mb-4 text-[25px] leading-[34px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[28px]">{section.title}</h2>
            {"paragraphs" in section && (
              <div className="space-y-4 text-[16px] leading-7 text-[#C8C9CF] sm:text-[17px]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    {section.id === "what-we-collect" && paragraph.startsWith("Information collected") ? <>
                      Information collected when you use the site: device and browser type, pages visited, the site that sent you here, approximate location from your IP address, and cookie data. Our <Link href="/cookies" className="underline decoration-white/40 underline-offset-4 hover:text-white">Cookie Policy</Link> explains this in detail.
                    </> : section.id === "contact-us" ? <>
                      Questions about this policy or your data: <a href="mailto:we@neukleos.com" className="underline decoration-white/40 underline-offset-4 hover:text-white">we@neukleos.com</a>, or write to either office above.
                    </> : paragraph}
                  </p>
                ))}
              </div>
            )}
            {"bullets" in section && (
              <ul className="list-disc space-y-2.5 border-l border-[#2A2A30] pl-5 text-[16px] leading-7 text-[#C8C9CF] sm:text-[17px]">
                {section.bullets.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
