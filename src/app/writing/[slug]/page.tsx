import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import MarketingMixChart from "@/components/writing/MarketingMixChart";
import Navbar from "@/components/Navbar";
import { ARTICLES, getArticle } from "@/data/articles";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article
    ? { title: `${article.title} | Neukleos`, description: article.subtitle }
    : { title: "Article | Neukleos" };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = article.relatedSlugs
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);
  const isFeatured = article.slug === "half-your-sales-would-happen-anyway";

  return (
    <div className="min-h-screen bg-black text-[#F5F5F7]">
      <Navbar activeLink="Writing" solidBackground />
      <main>
        <header className="flex flex-col items-center gap-7 px-6 pb-16 pt-16 text-center sm:pt-20 lg:px-0 lg:pt-[104px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 text-[15px] leading-5">
            <Link href="/writing" className="text-[#6E6F77] transition hover:text-white">Writing</Link>
            <span aria-hidden="true" className="text-[#6E6F77]">/</span>
            <span className="text-[#9A9BA3]">{article.category}</span>
          </nav>
          <h1 className="max-w-[1120px] text-[40px] leading-[1.08] tracking-[-0.035em] text-[#F5F5F7] sm:text-[52px] lg:text-[64px] lg:leading-[68px]">
            {article.slug === "half-your-sales-would-happen-anyway" ? <>
              Half your sales would happen anyway.<br />Here’s how to find the other half
            </> : article.title}
          </h1>
          <p className="max-w-[720px] text-[18px] leading-[28px] text-[#9A9BA3] sm:text-[21px] sm:leading-[31px]">{article.subtitle}</p>
          {article.author && (
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.15)]">
                  {article.author.avatar && <Image src={article.author.avatar} alt="" fill sizes="32px" className="object-cover" />}
                </div>
                <span className="text-[15px] leading-5 text-[#F5F5F7]">{article.author.name}</span>
              </div>
              <span className="text-[15px] leading-5 text-[#6E6F77]">{article.author.role}</span>
              <span className="text-[15px] leading-5 text-[#6E6F77]">{article.readTime}</span>
            </div>
          )}
        </header>

        {isFeatured && (
          <figure className="flex flex-col gap-3.5 px-6 pb-[72px] lg:px-0">
            <div className="mx-auto flex h-[min(640px,68vw)] min-h-[360px] w-full max-w-[1200px] items-center justify-center overflow-hidden rounded-3xl border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#060607_100%)] p-5 sm:p-8">
              <MarketingMixChart />
            </div>
            <figcaption className="mx-auto w-full max-w-[1200px] text-[14px] leading-5 text-[#6E6F77]">
              Weekly sales for a drinks brand, split by what drove them. The dark base is what would have sold with no marketing at all.
            </figcaption>
          </figure>
        )}

        {article.bodySections.length > 0 && (
          <article className="mx-auto flex max-w-[720px] flex-col gap-7 px-6 pb-16 text-[18px] leading-[30px] text-[#D8D9DE] sm:text-[20px] sm:leading-8 lg:px-0">
            {article.bodySections.map((block, index) => (
              <Fragment key={`${block.type}-${index}`}>
                {block.type === "heading" ? (
                  <h2 className="pt-6 text-[28px] leading-9 tracking-[-0.02em] text-[#F5F5F7] sm:text-[32px] sm:leading-10">{block.text}</h2>
                ) : (
                  <p>{block.text}</p>
                )}
                {isFeatured && index === 3 && article.pullQuote && (
                  <blockquote className="border-l-2 border-[#F5F5F7] py-2 pl-7 text-[22px] leading-[1.4] tracking-[-0.015em] text-[#F5F5F7] sm:text-[26px] sm:leading-9">
                    {article.pullQuote}
                  </blockquote>
                )}
              </Fragment>
            ))}
          </article>
        )}

        <section className="mx-auto flex max-w-[720px] flex-col gap-6 border-t border-[#1C1C21] px-6 pb-12 pt-7 sm:flex-row sm:items-center sm:justify-between lg:px-0">
          <div className="flex flex-col gap-1">
            <h2 className="text-[16px] leading-[22px] text-[#F5F5F7]">Want a model built on your numbers?</h2>
            <p className="text-[15px] leading-5 text-[#9A9BA3]">We’ll tell you if you have enough data first.</p>
          </div>
          <Link href="/contact" className="inline-flex w-fit items-center justify-center rounded-lg bg-[#F5F5F7] px-[22px] py-[14px] text-[16px] font-medium leading-5 text-black transition hover:bg-white">Book an audit</Link>
        </section>

        {related.length > 0 && (
          <section className="border-t border-[#1C1C21] px-6 pb-20 pt-16 sm:pt-20 lg:px-0 lg:pb-[120px]">
            <div className="mx-auto max-w-[1200px]">
              <h2 className="mb-8 text-[40px] leading-[48px] tracking-[-0.02em] text-[#F5F5F7] sm:text-[48px] sm:leading-[56px]">Read next</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {related.map((item) => (
                  <Link key={item.slug} href={`/writing/${item.slug}`} className="flex min-h-[150px] flex-col gap-3 rounded-[20px] border border-[#1C1C21] bg-[linear-gradient(180deg,#0B0B0E_0%,#070708_100%)] p-7 transition-colors hover:border-[#3A3A42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <p className="text-[14px] leading-[18px] text-[#6E6F77]">{item.category} · {item.readTime.replace(" read", "")}</p>
                    <h3 className="text-[22px] leading-[1.2] tracking-[-0.015em] text-[#F5F5F7]">{item.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
