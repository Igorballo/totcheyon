"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export type PromoCarouselSectionProps = {
  className?: string;
};

type PromoSlide = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

const slides: PromoSlide[] = [
  {
    src: "/unsplash:okVXy9tG3KY@2x.png",
    alt: "Avion survolant des monuments emblématiques",
    title: "Get special offers and more from Travel",
    description:
      "Facilisi vulputate malesuada libero vitae fusce placerat dignissim blandit.",
  },
  {
    src: "/Rectangle 3672@2x.png",
    alt: "Marché lacustre au Bénin",
    title: "Profitez d'offres exclusives avec Totcheyon",
    description:
      "Découvrez des expériences authentiques au Bénin à des tarifs avantageux.",
  },
  {
    src: "/image header@2x.png",
    alt: "Pirogues sur les eaux de Ganvié",
    title: "Explorez Ganvié et ses trésors cachés",
    description:
      "Réservez votre prochaine aventure lacustre et vivez la culture béninoise.",
  },
  {
    src: "/Rectangle 82@2x.png",
    alt: "Monument historique à Cotonou",
    title: "Voyagez autrement, explorez le Bénin",
    description:
      "Des circuits immersifs pour découvrir le patrimoine et les traditions locales.",
  },
  {
    src: "/ganvie detou png 1@2x.png",
    alt: "Vue aérienne de Ganvié",
    title: "Des promotions pour vos prochaines escapades",
    description:
      "Inscrivez-vous pour recevoir nos meilleures offres et conseils de voyage.",
  },
];

const SLIDE_INTERVAL_MS = 7000;
const INITIAL_SLIDE_INDEX = 0;

export default function PromoCarouselSection({
  className = "",
}: PromoCarouselSectionProps) {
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
      <div className="relative h-[min(85vw,560px)] min-h-[400px] w-full md:min-h-[480px] lg:min-h-[540px]">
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
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15" />

        <div className="relative z-30 flex h-full flex-col justify-center px-5 py-10 min-[926px]:px-12 min-[1351px]:px-16 md:py-12">
          <div className="flex max-w-[520px] flex-col gap-5 md:gap-6">
            <span className="inline-flex w-fit rounded-full bg-black px-4 py-1.5 text-[12px] font-medium leading-none text-gray-0-white md:text-[13px]">
              Publicité
            </span>

            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[22px] font-bold leading-[130%] text-gray-0-white md:text-[28px] lg:text-[32px]">
                {activeSlide.title}
              </h2>
              <p className="m-0 text-[14px] leading-[160%] text-white/85 md:text-num-16">
                {activeSlide.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-3 rounded-[30px] border-0 bg-goldenrod-100 px-6 py-3 text-[14px] font-medium leading-none text-gray-800 transition-opacity hover:opacity-90 md:text-num-16"
              >
                En savoir plus
                <Image
                  src="/ArrowRight.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] brightness-0"
                />
              </button>

              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-3 rounded-[30px] border border-white/80 bg-transparent px-6 py-3 text-[14px] font-medium leading-none text-gray-0-white transition-colors hover:bg-white/10 md:text-num-16"
              >
                Contacter
                <Image
                  src="/ArrowRight.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 md:bottom-6">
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
    </section>
  );
}
