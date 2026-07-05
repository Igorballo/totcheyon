"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
export type HeroHeaderProps = {
  className?: string;
};

type HeroSlide = {
  src: string;
  alt: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  subDescription: string;
};

const slides: HeroSlide[] = [
  {
    src: "/Rectangle 3671@2x.png",
    alt: "Vue aérienne des canaux de Ganvié",
    titleTop: "Cité",
    titleBottom: "lacustre",
    description:
      "Découvrez les paysages uniques du Bénin à travers une expérience immersive et authentique.",
    subDescription: "Chaque destination raconte une histoire mémorable.",
  },
  {
    src: "/image header@2x.png",
    alt: "Pêcheurs en pirogue sur les eaux de Ganvié",
    titleTop: "Village Lacustre",
    titleBottom: "de Ganvie",
    description:
      "We provide a variety of the best lodging accommodations for those of you who need it.",
    subDescription: "Don't worry about the quality of the service.",
  },
  {
    src: "/Rectangle 82@2x.png",
    alt: "Statue de l'Amazone à Cotonou",
    titleTop: "Monument",
    titleBottom: "historique",
    description:
      "Explorez le patrimoine culturel et les symboles qui façonnent l'identité béninoise.",
    subDescription: "Une immersion au cœur de l'histoire du Dahomey.",
  },
  {
    src: "/Rectangle 6@2x.png",
    alt: "Monument des Amazones du Dahomey",
    titleTop: "Culture",
    titleBottom: "et mémoire",
    description:
      "Vivez des expériences sensorielles qui relient traditions, art et modernité.",
    subDescription: "Le Bénin vous ouvre ses portes pour un voyage unique.",
  },
];

const SLIDE_INTERVAL_MS = 7000;
const INITIAL_SLIDE_INDEX = 1;

export default function HeroHeader({ className = "" }: HeroHeaderProps) {
  const [activeIndex, setActiveIndex] = useState(INITIAL_SLIDE_INDEX);
  const activeSlide = slides[activeIndex];

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [goNext]);

  return (
    <section className={`relative w-full overflow-hidden ${className}`}>
      <div className="relative h-[min(85vh,840px)] min-h-[580px] w-full min-[926px]:min-h-[640px]">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={index !== activeIndex}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority={index === INITIAL_SLIDE_INDEX}
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />

        <div className="relative z-20 flex h-full flex-col">
          <div className="relative flex flex-1 flex-col px-5 pb-6 pt-24 max-[925px]:pt-20 min-[926px]:px-12 min-[926px]:pt-28 min-[1351px]:px-16">
            <div className="mt-auto mb-20 flex w-full max-w-[1664px] flex-col gap-6 min-[926px]:mb-28 min-[926px]:gap-8">
              <div className="flex max-w-[680px] items-stretch gap-5 min-[926px]:max-w-[720px] min-[926px]:gap-6">
                <div className="w-1.5 shrink-0 rounded-full bg-goldenrod-100" />

                <div className="flex flex-col gap-3 min-[926px]:gap-4">
                  <p className="m-0 text-[clamp(1.25rem,3.2vw,2rem)] font-semibold leading-[150%] text-gray-0-white font-inter">
                    {activeSlide.description}
                  </p>
                  <p className="m-0 text-[clamp(1.05rem,2.2vw,1.3rem)] leading-[160%] text-white/80 font-inter">
                    {activeSlide.subDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-3 rounded-[30px] border-0 bg-goldenrod-100 px-6 py-3.5 text-num-16 font-medium leading-none text-gray-800 transition-opacity hover:opacity-90 font-inter"
                >
                  Faire la visite
                  <Image src="/ArrowRight.svg" alt="" width={20} height={20} className="h-5 w-5 brightness-0" />
                </button>

                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-3 rounded-[30px] border border-white/80 bg-transparent px-6 py-3.5 text-num-16 font-medium leading-none text-gray-0-white transition-colors hover:bg-white/10 font-inter"
                >
                  En savoir plus
                  <Image src="/ArrowRight.svg" alt="" width={20} height={20} className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Aller à la diapositive ${index + 1}`}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-8 bg-goldenrod-100"
                    : "w-5 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
