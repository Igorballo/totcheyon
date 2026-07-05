"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  experienceFilters,
  experiences,
  type Experience,
  type ExperienceFilter,
} from "@/constants/experiences";

export type ExperienceCatalogSectionProps = {
  className?: string;
};

type Filter = ExperienceFilter;

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z"
        stroke="#0A8753"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 17.5L14.1667 14.1667"
        stroke="#0A8753"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="8"
        width="11"
        height="7.5"
        rx="1.5"
        stroke="white"
        strokeWidth="1.5"
      />
      <path
        d="M6 8V5.5C6 3.567 7.567 2 9.5 2C11.433 2 13 3.567 13 5.5V8"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExperienceCard({
  id,
  imageSrc,
  location,
  date,
  title,
  excerpt,
  authorName,
  authorAvatarSrc,
  locked = false,
}: Omit<Experience, "category" | "locationLabel" | "detailTitle" | "description">) {
  return (
    <article className="flex min-w-0 flex-1 flex-col">
      <Link
        href={`/experiences/${id}`}
        className="flex h-full flex-col overflow-hidden rounded-num-15 bg-gray-0-white shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.05)] transition-shadow hover:shadow-[0px_4px_20px_rgba(107,_107,_107,_0.12)]"
      >
        <div className="relative h-56 w-full shrink-0 md:h-64 lg:h-72">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 925px) 100vw, 33vw"
          />
          <div className="absolute left-6 top-6 flex items-center gap-[7px] rounded-num-100 bg-gray-1700 py-num-6 px-num-12 [backdrop-filter:blur(15px)]">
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
          {locked ? (
            <div className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-gray-1700 [backdrop-filter:blur(15px)]">
              <LockIcon />
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-5 text-left font-inter md:px-6 md:pb-6">
          <div className="flex flex-col gap-2">
            <time className="text-[14px] leading-num-27 text-dimgray-200 md:text-num-14">
              {date}
            </time>
            <h3 className="m-0 text-[20px] font-bold leading-[130%] text-darkslategray font-golos-text md:text-num-6 md:leading-num-24">
              {title}
            </h3>
          </div>

          <p className="m-0 text-[14px] leading-num-24 text-dimgray-200 md:text-num-10">
            {excerpt}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                className="h-7 w-7 shrink-0 rounded-num-50 object-cover"
                loading="lazy"
                width={28}
                height={28}
                alt=""
                src={authorAvatarSrc}
              />
              <span className="truncate text-[14px] font-semibold leading-num-27 text-dimgray-200 md:text-num-12">
                {authorName}
              </span>
            </div>
            <span className="shrink-0 rounded-num-25 bg-gradient-to-b from-[#11de89] to-seagreen-100 px-4 py-1.5 text-[13px] font-medium text-gray-0-white shadow-[0px_4px_6.8px_rgba(0,_0,_0,_0.2)] md:px-4 md:py-num-2 md:text-num-10">
              Lire l&apos;article
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function ExperienceCatalogSection({
  className = "",
}: ExperienceCatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleExperiences = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return experiences.filter((experience) => {
      const matchesFilter =
        activeFilter === "Tous" || experience.category === activeFilter;

      const matchesSearch =
        normalizedQuery.length === 0 ||
        experience.title.toLowerCase().includes(normalizedQuery) ||
        experience.location.toLowerCase().includes(normalizedQuery) ||
        experience.excerpt.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section
      className={`w-full bg-gray-0-white px-5 py-10 md:px-8 md:py-14 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-8 md:gap-20">
        <div className="flex flex-col items-stretch gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <label className="relative block w-full shrink-0 md:max-w-[380px] lg:max-w-[420px]">
            <span className="sr-only">Rechercher une expérience</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="SEARCH..."
              className="w-full rounded-[80px] border-2 border-seagreen-100 bg-gray-0-white py-3 pl-6 pr-12 text-[14px] font-medium uppercase tracking-[0.12em] text-seagreen-100 outline-none placeholder:font-medium placeholder:text-seagreen-100 md:py-2.5 md:text-num-16"
            />
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </span>
          </label>

          <div
            className="flex w-fit max-w-full items-stretch overflow-hidden rounded-[44px] bg-whitesmoke-100 p-1 lg:ml-auto"
            role="tablist"
            aria-label="Filtres d'expériences"
          >
            {experienceFilters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`flex-1 cursor-pointer rounded-[40px] border-0 px-2 py-2 text-num-12 tracking-num-0_36 leading-[180%] text-gray-600 font-inter whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-gradient-to-b from-[#f9ec7c] to-[#f5b100] text-gray-600 shadow-[0px_2px_8px_rgba(229,186,16,0.25)]"
                      : "bg-transparent hover:bg-white/60"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={activeFilter}
          className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleExperiences.length > 0 ? (
            visibleExperiences.map((experience) => (
              <ExperienceCard key={experience.id} {...experience} />
            ))
          ) : (
            <p className="col-span-full py-12 text-center text-num-16 text-dimgray-200 font-inter">
              Aucune expérience trouvée pour cette recherche.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
