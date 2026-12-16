"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "using-this-site", title: "Using this site", paragraphs: ["By using neukleos.com you agree to these terms. If you don’t agree, please don’t use the site."] },
  { id: "about-neukleos", title: "About Neukleos", paragraphs: ["Neukleos builds AI into how businesses run, sell and create, across digital transformation, growth and performance marketing, creative technology, and products and platforms. Information on this site is for general business purposes and is not professional advice for your specific situation."] },
  { id: "website-content", title: "Website content", paragraphs: ["We work to keep everything here accurate and current, but we can’t promise it is complete or error-free. Results in our case studies are specific to those clients and are not a guarantee of future results. We may change or remove content without notice."] },
  { id: "intellectual-property", title: "Intellectual property", paragraphs: ["The text, images, layouts, logos and design of this site belong to Neukleos or its licensors. You may share links and short quotes with credit. Anything else, including copying, republishing or commercial use, needs our written permission."] },
  { id: "enquiries-and-proposals", title: "Enquiries and proposals", paragraphs: ["Sending an enquiry or receiving a free audit doesn’t create a client relationship or an obligation on either side. Any project is governed by its own proposal, statement of work or agreement."] },
  { id: "acceptable-use", title: "Acceptable use", bullets: [
    "Don’t misuse the site or try to disrupt how it works.",
    "Don’t submit unlawful, misleading, harmful or infringing content.",
    "Don’t try to gain unauthorised access to our systems or data.",
    "Don’t scrape the site or use it to train AI models without our permission.",
  ] },
  { id: "woosh", title: "Woosh", paragraphs: ["Woosh, our creator marketing platform, has its own terms of service for brands and creators, which you accept when you sign up. Where they differ from these terms, the Woosh terms apply to your use of Woosh."] },
  { id: "third-party-links-and-brands", title: "Third-party links and brands", paragraphs: ["This site links to other platforms and shows the names and logos of tools such as Gemini, Claude, ChatGPT, Meta AI and Grok to describe how AI is used. Those names belong to their owners. Showing them doesn’t mean they endorse Neukleos, and we’re not responsible for third-party sites."] },
  { id: "limitation-of-liability", title: "Limitation of liability", paragraphs: ["To the fullest extent the law allows, Neukleos is not liable for any loss, damage or business interruption arising from using this site or relying on its content."] },
  { id: "governing-law", title: "Governing law", paragraphs: ["These terms are governed by the laws of the Federal Republic of Nigeria. If you are a consumer in the UK, you keep the protections of UK law."] },
  { id: "contact-us", title: "Contact us", paragraphs: ["Questions about these terms: we@neukleos.com. Our handling of personal data is set out in the Privacy Policy."] },
] as const;

export default function TermsContent() {
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => node !== null);
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    }, { rootMargin: "-12% 0px -72% 0px", threshold: [0, 0.1] });
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 pb-24 pt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:px-0 lg:pb-[140px] lg:pt-[72px] xl:grid-cols-[280px_760px] xl:gap-[120px]">
      <aside className="hidden lg:sticky lg:top-28 lg:block">
        <p className="mb-3.5 pb-1.5 text-[14px] leading-5 text-[#9A9BA3]">On this page</p>
        <nav aria-label="Terms sections" className="flex flex-col gap-3.5">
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
                    {section.id === "contact-us" ? <>
                      Questions about these terms: <a href="mailto:we@neukleos.com" className="underline decoration-white/40 underline-offset-4 hover:text-white">we@neukleos.com</a>. Our handling of personal data is set out in the <Link href="/privacy" className="underline decoration-white/40 underline-offset-4 hover:text-white">Privacy Policy</Link>.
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
