"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  articles,
  creativeMosaic,
  WRITING_TABS,
  type Article,
  type CardArticle,
  type ChartVisual,
  type FeaturedArticle,
  type RowArticle,
  type WritingTab,
} from "./writingArticles";

const ALL_ARTICLES_HREF = "/writing";

const isFeatured = (a: Article): a is FeaturedArticle => a.layout === "featured";
const isCard = (a: Article): a is CardArticle => a.layout === "card";
const isRow = (a: Article): a is RowArticle => a.layout === "row";

function MaybeLink({
  href,
  className,
  children,
}: {
  href: string | null;
  className?: string;
  children: ReactNode;
}) {
  if (!href) return <span className={className}>{children}</span>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/* ---------- card visuals ---------- */

function CreativeMosaic() {
  const { tiles, highlightIndex, tooltip } = creativeMosaic;
  return (
    <div className="rounded-xl border border-white/[0.05] bg-[#111114] p-4">
      <div className="relative">
        <span className="absolute -top-1.5 left-[34%] z-20 whitespace-nowrap rounded bg-[#F5F5F7] px-2 py-1 text-[11px] font-medium leading-[14px] text-black">
          {tooltip}
        </span>
        <ul className="grid grid-cols-4 gap-1.5">
          {tiles.map((tile, i) => {
            const active = i === highlightIndex;
            return (
              <li key={tile.src} className={active ? "relative z-10" : ""}>
                <div
                  className={`relative aspect-[106/72] overflow-hidden rounded-[20px] bg-[#1A1A1E] ${
                    active
                      ? "outline-2 outline outline-offset-2 outline-white"
                      : ""
                  }`}
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    sizes="(min-width: 1024px) 106px, 25vw"
                    className={`object-cover ${active ? "" : "opacity-[0.55]"}`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const CHART_LEGEND = [
  { label: "TV", color: "#2F70D0" },
  { label: "Social", color: "#45AA3F" },
  { label: "Radio", color: "#FFC313" },
  { label: "Outdoor", color: "#F2161F" },
];

function SalesChart({ visual, wide }: { visual: ChartVisual; wide: boolean }) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-[#111114] p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-[13px] leading-4 text-[#9A9BA3]">
          Weekly sales by channel, 52 weeks
        </p>
        <ul className="flex items-center gap-3 text-[12px] leading-4 text-[#9A9BA3]">
          {CHART_LEGEND.map((item) => (
            <li key={item.label} className="flex items-center gap-1">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-3 h-[150px]">
        <Image
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          sizes={
            wide
              ? "(min-width: 768px) 45vw, 100vw"
              : "(min-width: 1024px) 560px, (min-width: 768px) 45vw, 100vw"
          }
          className="h-[150px] w-full object-fill"
        />
        {"tooltip" in visual && visual.tooltip && (
          <span className="absolute left-[290px] top-1 whitespace-nowrap rounded bg-[#F5F5F7] px-2 py-1 text-[11px] font-medium leading-[14px] text-black">
            {visual.tooltip}
          </span>
        )}
      </div>
    </div>
  );
}

function CardVisualView({
  visual,
  wide,
}: {
  visual: CardArticle["visual"];
  wide: boolean;
}) {
  if (visual.kind === "mosaic") return <CreativeMosaic />;
  return <SalesChart visual={visual} wide={wide} />;
}

/* ---------- cards ---------- */

function FeaturedCard({ article }: { article: FeaturedArticle }) {
  return (
    <article className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141416] p-6 sm:min-h-[580px] sm:p-8 md:col-span-2 lg:col-span-1 lg:min-h-[620px] lg:p-9">
      <Image
        src={article.image}
        alt={article.imageAlt}
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="object-cover object-[84%_35%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.7) 62%, rgba(0,0,0,0.95) 100%)",
        }}
      />

      <div className="relative z-10">
        <p className="mb-3 text-[11.5px]">
          <span className="text-white/90">{article.category}</span>
          <span className="text-[#A3A3A8]"> · {article.readTime}</span>
        </p>
        <h3 className="max-w-[480px] text-2xl font-normal leading-[1.18] tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px]">
          {article.title}
        </h3>
        <p className="mt-3.5 max-w-[500px] text-[13px] leading-[1.55] text-[#A3A3A8] sm:text-[13.5px]">
          {article.excerpt}
        </p>

        <div className="mt-7 flex items-center justify-between gap-4 pt-1">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#1A1A1E]">
              <Image
                src={article.author.avatar}
                alt=""
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-white">
                {article.author.name}
              </p>
              <p className="text-[11px] text-[#7A7A80]">
                {article.author.role} · {article.author.date}
              </p>
            </div>
          </div>
          <MaybeLink
            href={article.href}
            className="shrink-0 rounded-sm text-[12.5px] text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
          >
            Read the article
          </MaybeLink>
        </div>
      </div>
    </article>
  );
}

function SecondaryCard({
  article,
  wide = false,
}: {
  article: CardArticle;
  wide?: boolean;
}) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5 sm:p-6 lg:flex-1 ${
        wide ? "md:flex-row md:items-end md:gap-10" : ""
      }`}
    >
      <div className={`mb-5 ${wide ? "md:mb-0 md:w-1/2 md:shrink-0" : ""}`}>
        <CardVisualView visual={article.visual} wide={wide} />
      </div>
      <div className={wide ? "md:flex-1" : ""}>
        <p className="mb-2 text-[11.5px]">
          <span className="text-white/90">{article.category}</span>
          <span className="text-[#A3A3A8]"> · {article.readTime}</span>
        </p>
        <h3 className="text-[17px] font-normal leading-[1.3] tracking-[-0.015em] text-white sm:text-[18px]">
          <MaybeLink
            href={article.href}
            className="rounded-sm transition hover:text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
          >
            {article.title}
          </MaybeLink>
        </h3>
      </div>
    </article>
  );
}

function IndexRow({ article }: { article: RowArticle }) {
  return (
    <li>
      <MaybeLink
        href={article.href}
        className="group flex flex-col justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 sm:flex-row sm:items-center sm:py-6"
      >
        <span className="flex shrink-0 items-center gap-6 text-[12px] text-[#7A7A80] sm:gap-10">
          <span className="w-16">{article.date}</span>
          <span className="w-24">{article.category}</span>
        </span>
        <span className="flex-1 text-[15px] font-normal text-white transition group-hover:text-neutral-300 sm:px-4 sm:text-[16px]">
          {article.title}
        </span>
        <span className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
          <span className="text-[12px] text-[#7A7A80]">{article.readTime}</span>
          <span className="relative h-[48px] w-[84px] shrink-0 overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#141416]">
            <Image
              src={article.thumb}
              alt=""
              fill
              sizes="84px"
              className="object-cover"
            />
          </span>
        </span>
      </MaybeLink>
    </li>
  );
}

/* ---------- section ---------- */

export default function WritingSection() {
  const [tab, setTab] = useState<WritingTab>("Latest");

  const visible =
    tab === "Latest" ? articles : articles.filter((a) => a.category === tab);
  const featured = visible.find(isFeatured);
  const cards = visible.filter(isCard);
  const rows = visible.filter(isRow);
  const hasTop = Boolean(featured) || cards.length > 0;

  return (
    <section className="bg-black">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-12 lg:px-0 lg:pb-[140px] lg:pt-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[44px]">
            <span className="block text-white">Writing</span>
            <span className="block text-[#7A7A80]">
              Notes from putting AI to work
            </span>
          </h2>
          <Link
            href={ALL_ARTICLES_HREF}
            className="shrink-0 self-start pb-1 text-[13px] font-normal text-white underline decoration-white/60 underline-offset-4 transition hover:text-neutral-300 sm:self-end"
          >
            All articles
          </Link>
        </div>

        {/* Category tabs */}
        <div
          role="group"
          aria-label="Filter articles by category"
          className="mb-8 flex items-center gap-6 overflow-x-auto pb-1 [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
        >
          {WRITING_TABS.map((name) => {
            const active = name === tab;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(name)}
                className={`whitespace-nowrap border-b pb-2 text-[12.5px] outline-none transition focus-visible:border-white/60 focus-visible:text-white ${
                  active
                    ? "border-white font-medium text-white"
                    : "border-transparent font-normal text-[#7A7A80] hover:text-neutral-300"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Empty state */}
        {visible.length === 0 && (
          <p
            role="status"
            className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] px-6 py-16 text-center text-[13px] text-[#7A7A80]"
          >
            More writing coming soon.
          </p>
        )}

        {/* Featured bento (Latest) */}
        {featured && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[680px_1fr] lg:gap-5">
            <FeaturedCard article={featured} />
            {/* `contents` below lg so the cards become grid items; stacked column at lg */}
            <div className="contents lg:flex lg:flex-col lg:gap-5">
              {cards.map((card) => (
                <SecondaryCard key={card.id} article={card} />
              ))}
            </div>
          </div>
        )}

        {/* Filtered cards (no featured match) */}
        {!featured && cards.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {cards.map((card) => (
              <div
                key={card.id}
                className={`flex ${cards.length === 1 ? "md:col-span-2" : ""}`}
              >
                <SecondaryCard article={card} wide={cards.length === 1} />
              </div>
            ))}
          </div>
        )}

        {/* Editorial index */}
        {rows.length > 0 && (
          <ul
            className={`divide-y divide-white/[0.08] border-t border-white/[0.08] ${
              hasTop ? "mt-8" : ""
            }`}
          >
            {rows.map((row) => (
              <IndexRow key={row.id} article={row} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
