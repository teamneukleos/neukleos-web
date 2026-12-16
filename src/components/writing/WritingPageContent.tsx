"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import MarketingMixChart from "@/components/writing/MarketingMixChart";
import { ARTICLES, FEATURED_ARTICLE } from "@/data/articles";

const categories = ["Everything", "Operations", "Marketing", "Measurement", "Creative", "Company"] as const;
type Category = (typeof categories)[number];

const articles = ARTICLES.filter((article) => article.slug !== FEATURED_ARTICLE.slug);

export default function WritingPageContent() {
  const [activeCategory, setActiveCategory] = useState<Category>("Everything");
  const visibleArticles = useMemo(
    () => activeCategory === "Everything" ? articles : articles.filter((article) => article.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="bg-black text-[#F5F5F7]">
      <section className="mx-auto max-w-[1200px] px-6 pb-0 pt-6 lg:px-0">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h1 className="flex flex-col text-[64px] leading-[0.94] tracking-[-0.045em] sm:text-[84px] lg:text-[104px] lg:leading-[98px]">
            <span>Writing</span>
            <span className="text-[#6E6F77]">from the work</span>
          </h1>
          <p className="max-w-[380px] pb-2.5 text-[17px] leading-[26px] text-[#9A9BA3]">
            What we learn putting AI to work in real businesses, written by the people who did it.
          </p>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-b border-[#1C1C21] pb-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Filter articles by category">
            {categories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer text-[16px] leading-[22px] transition-colors ${selected ? "text-[#F5F5F7] underline decoration-1 underline-offset-[8px]" : "text-[#6E6F77] hover:text-white"}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="shrink-0 text-[15px] leading-5 text-[#6E6F77]">A new piece most weeks</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 pt-10 lg:px-0 lg:pb-20">
       <Link href={`/writing/${FEATURED_ARTICLE.slug}`} className="group grid grid-cols-1 items-center gap-10 focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#060607_100%)] p-4 sm:min-h-[440px] sm:p-5 lg:h-[520px]">
          <MarketingMixChart />
        </div>
        <article className="flex flex-col gap-5">
          <p className="text-[15px] leading-5 text-[#9A9BA3]">{FEATURED_ARTICLE.category} · {FEATURED_ARTICLE.readTime}</p>
          <h2 className="text-[36px] leading-[1.12] tracking-[-0.03em] text-[#F5F5F7] transition-colors group-hover:text-white sm:text-[42px] lg:text-[48px] lg:leading-[54px]">
            {FEATURED_ARTICLE.title}
          </h2>
          <p className="text-[17px] leading-[26px] text-[#9A9BA3]">
            {FEATURED_ARTICLE.subtitle}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.15)]">
              <Image src={FEATURED_ARTICLE.author?.avatar ?? "/images/writing/author-tolu.jpg"} alt="" fill sizes="28px" className="object-cover" />
            </div>
            <div>
              <p className="text-[13px] leading-5 text-[#F5F5F7]">{FEATURED_ARTICLE.author?.name}</p>
              <p className="text-[12px] leading-[18px] text-[#9A9BA3]">{FEATURED_ARTICLE.author?.role}</p>
            </div>
          </div>
        </article>
       </Link>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-0 lg:pb-[120px]" aria-label="Articles">
        {visibleArticles.map((article) => (
          <Link key={article.slug} href={`/writing/${article.slug}`} className="group grid grid-cols-1 items-baseline gap-3 border-t border-[#1C1C21] py-7 last:border-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-x-8 lg:grid-cols-[180px_minmax(0,1fr)_320px_100px] lg:gap-x-10 lg:py-8">
            <p className="text-[14px] leading-5 text-[#6E6F77]">{article.category}</p>
            <h3 className="text-[22px] leading-[1.24] tracking-[-0.015em] text-[#F5F5F7] transition-colors group-hover:text-white sm:text-[26px] sm:leading-8">{article.title}</h3>
            <p className="text-[15px] leading-[22px] text-[#9A9BA3]">{article.subtitle}</p>
            <p className="text-right text-[14px] leading-5 text-[#6E6F77]">{article.readTime.replace(" read", "")}</p>
          </Link>
        ))}
      </section>

      <section className="border-t border-[#1C1C21] bg-[#0B0B0E] px-6 py-10 sm:py-12 lg:px-0 lg:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[24px] leading-[31px] tracking-[-0.015em] text-[#F5F5F7] sm:text-[26px]">One email a month, worth opening</h2>
            <p className="max-w-[600px] text-[15px] leading-[22px] text-[#9A9BA3]">The best of what we wrote, plus one number we couldn’t stop thinking about.</p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="writing-newsletter-email">Your work email</label>
            <input id="writing-newsletter-email" name="email" type="email" required placeholder="Your work email" className="h-12 w-full rounded-lg border border-[#3A3A42] bg-transparent px-[18px] text-[16px] leading-5 text-white outline-none placeholder:text-[#6E6F77] focus:border-[#9A9BA3] sm:w-80" />
            <button type="submit" className="h-12 rounded-lg bg-[#F5F5F7] px-[22px] text-[16px] font-medium leading-5 text-black transition hover:bg-white">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
