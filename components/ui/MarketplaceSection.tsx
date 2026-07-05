"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";

export type MarketplaceSectionProps = {
  className?: string;
};

type Product = {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
  price: string;
  rating: string;
  location: string;
};

const CARD_IMAGE_HEIGHT = 284;
const FEATURED_WIDTH = 400;
const FEATURED_HEIGHT = 324;

const products: Product[] = [
  {
    id: "1",
    imageSrc: "/Rectangle 14343@2x.png",
    title: "Cappadocia",
    description:
      "Mudah salah satu dunia yang paling terkenal balon... Baca Selengkapnya",
    price: "1.799,000 CFA",
    rating: "5.0",
    location: "Turkey",
  },
  {
    id: "2",
    imageSrc: "/Rectangle 14342@2x.png",
    title: "Sossusvlei",
    description:
      "Pasir merah dan oranye padang pasir Namib di sekitar... Baca Selengkapnya",
    price: "2.211,000 CFA",
    rating: "4.5",
    location: "Namibia",
  },
  {
    id: "3",
    imageSrc: "/Rectangle 1434@2x.png",
    title: "Albuquerque",
    description:
      "Selama sembilan hari pada bulan oktober, Albuquerque.... Baca Selengkapnya",
    price: "1.800,000 CFA",
    rating: "4.5",
    location: "New Mexico",
  },
];

function RatingBadge({ rating }: { rating: string }) {
  return (
    <div className="flex items-center gap-3 rounded-num-46 bg-gray-1500 py-num-6 pl-num-6 pr-num-14 shadow-[7px_0px_20px_rgba(255,_255,_255,_0.15)_inset] [backdrop-filter:blur(8px)]">
      <div className="rounded-num-58 bg-gradient-to-b from-[#f9ec7c] to-[#f5b100] p-2 shadow-[4px_8px_20px_rgba(0,_0,_0,_0.15)]">
        <Image
          src="/Star.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
        />
      </div>
      <span className="text-num-18 font-medium tracking-num-0_36 leading-[180%] text-gray-0-white">
        {rating}
      </span>
    </div>
  );
}

function LocationBadge({ location }: { location: string }) {
  return (
    <div className="flex items-center gap-[7px] rounded-num-100 bg-gray-1700 py-num-6 px-num-12 [backdrop-filter:blur(15px)]">
      <Image
        src="/fluent-location-16-filled.svg"
        alt=""
        width={20}
        height={20}
        className="h-5 w-5 shrink-0"
      />
      <span className="text-num-18 font-medium tracking-num-0_36 leading-[180%] text-gray-0-white whitespace-nowrap">
        {location}
      </span>
    </div>
  );
}

function ProductCard({
  imageSrc,
  title,
  description,
  price,
  rating,
  location,
}: Omit<Product, "id">) {
  return (
    <article className="w-[min(400px,85vw)] shrink-0">
      <div className="relative overflow-hidden rounded-num-30 shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.08)]">
        <div
          data-card-image
          className="relative w-full overflow-hidden"
          style={{ height: CARD_IMAGE_HEIGHT }}
        >
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            sizes="400px"
          />
          <div className="absolute top-5 left-5 z-10">
            <RatingBadge rating={rating} />
          </div>
          <div className="absolute top-5 right-5 z-10">
            <LocationBadge location={location} />
          </div>
        </div>

        <div className="relative z-10 overflow-hidden rounded-b-num-30 border-t border-white bg-[rgba(255,255,255,0.92)] px-5 pb-6 pt-5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_24px_rgba(255,255,255,0.35)] [backdrop-filter:blur(20px)_saturate(120%)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white/90"
          />

          <h3 className="relative m-0 text-[24px] font-bold leading-num-28 text-gray-800 font-golos-text mq450:text-num-19">
            {title}
          </h3>
          <p className="relative mt-3 text-num-18 leading-[152%] text-dimgray-200 font-inter">
            {description.split("Baca Selengkapnya")[0]}
            <span className="text-seagreen-100">Baca Selengkapnya</span>
          </p>

          <div className="relative mt-4 flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-num-14 text-dimgray-200 font-mixed">Prix</span>
              <span className="text-num-18 font-bold text-gray-800 font-mixed">
                {price}
              </span>
            </div>
            <button
              type="button"
              className="rounded-num-45 bg-gradient-to-b from-[#11de89] to-seagreen-100 px-5 py-num-9 text-num-14 font-medium tracking-num--0_14 leading-[180%] text-gray-0-white cursor-pointer border-0"
            >
              Acheter
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MarketplaceSection({
  className = "",
}: MarketplaceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [greenHeight, setGreenHeight] = useState(0);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

  useLayoutEffect(() => {
    const updateGreenHeight = () => {
      const section = sectionRef.current;
      if (!section) return;

      const cardImage = section.querySelector("[data-card-image]");
      if (!cardImage) return;

      const sectionTop = section.getBoundingClientRect().top;
      const imageBottom = cardImage.getBoundingClientRect().bottom;
      setGreenHeight(Math.ceil(imageBottom - sectionTop));
    };

    updateGreenHeight();
    window.addEventListener("resize", updateGreenHeight);

    const observer = new ResizeObserver(updateGreenHeight);
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      window.removeEventListener("resize", updateGreenHeight);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-gray-0-white px-5 pb-[94px] pt-16 mq925:px-12 mq925:pt-20 mq925:pb-[61px] min-[1351px]:px-20 mq450:pb-10 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 bg-[#c8ddd0]"
        style={{ height: greenHeight > 0 ? greenHeight : undefined }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1664px]">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-[560px]">
            <h2 className="m-0 text-num-40 font-bold leading-[130%] tracking-[-0.4px] text-gray-800 font-golos-text mq925:text-num-32 mq450:text-[24px]">
              Ahimin : Notre vitrine d&apos;exposition)
            </h2>
            <p className="mt-6 text-num-20 leading-[180%] text-gray-1800 font-inter mq450:text-num-16">
              Chaque achat soutient directement les exposants. 85% du prix
              revient à l&apos;artisan, préservant ainsi le savoir-faire
              ancestral béninois.
            </p>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Précédent"
              className="cursor-pointer border-0 bg-transparent p-0"
            >
              <Image
                src="/images/white-arrow.png"
                alt=""
                width={83}
                height={79}
                className="h-[79px] w-[83px]"
              />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Suivant"
              className="cursor-pointer border-0 bg-transparent p-0"
            >
              <Image
                src="/images/yellow-arrow.png"
                alt=""
                width={83}
                height={79}
                className="h-[79px] w-[83px]"
              />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-10 min-[926px]:flex-row">
          <div className="flex justify-center min-[926px]:items-center min-[926px]:self-stretch min-[926px]:justify-start">
            <div
              className="relative shrink-0"
              style={{
                width: FEATURED_WIDTH,
                height: FEATURED_HEIGHT,
                maxWidth: "85vw",
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-num-30 shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.08)]">
                <Image
                  src="/Rectangle 1446@2x.png"
                  alt="Ganvié"
                  fill
                  className="object-cover"
                  sizes={`${FEATURED_WIDTH}px`}
                  priority
                />
                <div className="absolute top-8 left-6">
                  <LocationBadge location="Turkey" />
                </div>
              </div>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex min-w-0 flex-1 items-start gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
