"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

export type ActualitesSectionProps = {
  className?: string;
};

const tabs = [
  "A la une",
  "Culture & Patrimoine",
  "Événements & Expériences",
] as const;

type Tab = (typeof tabs)[number];

type Article = {
  id: string;
  imageSrc: string;
  location: string;
  date: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorAvatarSrc: string;
  category: Tab;
  featured: boolean;
};

const articles: Article[] = [
  {
    id: "1",
    imageSrc: "/images/we-love-eya.png",
    location: "Turkey",
    date: "Sep 08, 2026",
    title: "Exclusive Atlantis Deal for Airline Staff",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Événements & Expériences",
    featured: true,
  },
  {
    id: "2",
    imageSrc: "/images/vodou-days2.png",
    location: "Turkey",
    date: "Sep 08, 2026",
    title: "Exclusive Atlantis Deal for Airline Staff",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Culture & Patrimoine",
    featured: true,
  },
  {
    id: "3",
    imageSrc: "/images/vodou-days.png",
    location: "Turkey",
    date: "Sep 08, 2026",
    title: "Exclusive Atlantis Deal for Airline Staff",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Culture & Patrimoine",
    featured: true,
  },
];

function filterArticlesByTab(items: Article[], tab: Tab): Article[] {
  if (tab === "A la une") {
    return items.filter((article) => article.featured);
  }

  return items.filter((article) => article.category === tab);
}

function ArticleCard({
  imageSrc,
  location,
  date,
  title,
  excerpt,
  authorName,
  authorAvatarSrc,
}: Omit<Article, "id" | "category" | "featured">) {
  return (
    <article className="flex flex-col min-w-0 flex-1">
      <div className="flex flex-col h-full shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.05)] rounded-num-15 bg-gray-0-white overflow-hidden">
        <div className="relative h-56 w-full shrink-0 md:h-64 lg:h-72">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 925px) 100vw, 33vw"
          />
          <div className="absolute top-6 left-6 flex items-center gap-[7px] rounded-num-100 bg-gray-1700 py-num-6 px-num-12 [backdrop-filter:blur(15px)]">
            <Image
              className="h-5 w-5 shrink-0"
              width={20}
              height={20}
              alt=""
              src="/fluent-location-16-filled.svg"
            />
            <span className="text-[15px] font-medium tracking-num-0_36 leading-[180%] text-gray-0-white md:text-num-18">
              {location}
            </span>
          </div>
        </div>

        <div className="flex flex-col flex-1 gap-3 px-5 pt-5 pb-5 text-left font-inter md:px-6 md:pb-6">
          <div className="flex flex-col gap-2">
            <time className="text-[14px] leading-num-27 text-dimgray-200 md:text-num-14">
              {date}
            </time>
            <h3 className="m-0 text-[20px] leading-[130%] font-bold font-golos-text text-darkslategray md:text-num-6 md:leading-num-24">
              {title}
            </h3>
          </div>

          <p className="m-0 text-[14px] leading-num-24 text-dimgray-200 md:text-num-10">
            {excerpt}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3 min-w-0">
              <Image
                className="h-7 w-7 shrink-0 rounded-num-50 object-cover"
                loading="lazy"
                width={28}
                height={28}
                alt=""
                src={authorAvatarSrc}
              />
              <span className="text-[14px] font-semibold leading-num-27 text-dimgray-200 truncate md:text-num-12">
                {authorName}
              </span>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-num-25 bg-gradient-to-b from-[#11de89] to-seagreen-100 px-4 py-1.5 text-[13px] font-medium  text-gray-0-white shadow-[0px_4px_6.8px_rgba(0,_0,_0,_0.2)] cursor-pointer border-0 md:px-4 md:py-num-2 md:text-num-10"
            >
              Lire l&apos;article
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ActualitesSection({
  className = "",
}: ActualitesSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>("A la une");

  const visibleArticles = useMemo(
    () => filterArticlesByTab(articles, activeTab),
    [activeTab],
  );

  return (
    <section
      className={`relative w-full overflow-hidden bg-gray-0-white px-5 py-12 md:px-8 md:py-20 ${className}`}
    >
      <div className="pointer-events-none absolute left-0 top-6 z-0 md:top-10">
        <Image
          src="/images/illustration-1.png"
          alt=""
          width={173}
          height={184}
          aria-hidden
          className="h-auto w-[110px] opacity-60 md:w-[150px]"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 md:gap-12">
        <header className="flex max-w-[720px] flex-col items-center gap-4 text-center">
          <h2 className="m-0 text-[28px] font-bold leading-[1.2] font-golos-text md:text-[36px] lg:text-num-45">
            <span className="text-gray-200">Actualités </span>
            <span className="text-seagreen-100">Totcheton</span>
          </h2>
          <p className="m-0 max-w-[560px] text-[14px] leading-[152%] text-zinc-400 font-inter md:text-num-16">
            Suivez-nous pour toujours etre a l&apos;afflut des informations.
            Découvrez nos articles sur la culture béninoise et le tourisme.
          </p>
        </header>

        <div
          className="flex w-full max-w-[720px] items-stretch overflow-hidden rounded-[44px] bg-whitesmoke-100 p-1"
          role="tablist"
          aria-label="Catégories d'actualités"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-[40px] px-2 py-2 text-num-16 font-medium tracking-num-0_36 leading-[180%] text-gray-600 font-inter cursor-pointer border-0 whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-gradient-to-b from-[#f9ec7c] to-[#f5b100] text-gray-600 shadow-[0px_2px_8px_rgba(229,186,16,0.25)]"
                    : "bg-transparent hover:bg-white/60"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={activeTab}
          className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleArticles.length > 0 ? (
            visibleArticles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))
          ) : (
            <p className="col-span-full py-12 text-center text-num-16 text-dimgray-200 font-inter">
              Aucun article disponible pour cette catégorie pour le moment.
            </p>
          )}
        </div>

        <button
          type="button"
          className="flex items-center gap-3 rounded-[80px] bg-[#E5BA10] px-8 py-3.5 text-sm font-medium text-white font-inter cursor-pointer border-0 md:px-10 md:py-3 md:text-num-18"
        >
          Voir plus
          <Image
            src="/ArrowRight.svg"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 text-white"
          />
        </button>
      </div>
    </section>
  );
}
