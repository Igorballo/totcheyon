"use client";

import { useState } from "react";
import Image from "next/image";

export type TestimonialsSectionProps = {
  className?: string;
};

type Testimonial = {
  id: string;
  name: string;
  avatarSrc: string;
  rating: number;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Bang Upin",
    avatarSrc: "/Frame 162@2x.png",
    rating: 4,
    quote:
      "Pengalaman yang sangat menyenangkan, di tambah pelayananya ramah banget, top banget, rekomend buat yang mau cobain!",
  },
  {
    id: "2",
    name: "Amina K.",
    avatarSrc: "/Ellipse 12@2x.png",
    rating: 5,
    quote:
      "Une découverte du Bénin authentique et bien organisée. Les visites à Ganvié et Ouidah resteront gravées dans ma mémoire.",
  },
  {
    id: "3",
    name: "Marc D.",
    avatarSrc: "/Ellipse 18@2x.png",
    rating: 5,
    quote:
      "Plateforme intuitive, contenus immersifs et équipe très réactive. Je recommande Totcheyon sans hésiter.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;

        return (
          <svg
            key={index}
            width="18"
            height="18"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
          >
            <path
              d="M11.9446 9.54675C11.7719 9.71408 11.6926 9.95608 11.7319 10.1934L12.3246 13.4734C12.3746 13.7514 12.2573 14.0328 12.0246 14.1934C11.7966 14.3601 11.4933 14.3801 11.2446 14.2468L8.29195 12.7067C8.18928 12.6521 8.07528 12.6228 7.95862 12.6194H7.77795C7.71528 12.6288 7.65395 12.6487 7.59795 12.6794L4.64462 14.2268C4.49862 14.3001 4.33328 14.3261 4.17128 14.3001C3.77662 14.2254 3.51328 13.8494 3.57795 13.4528L4.17128 10.1727C4.21062 9.93342 4.13128 9.69008 3.95862 9.52008L1.55128 7.18675C1.34995 6.99142 1.27995 6.69808 1.37195 6.43342C1.46128 6.16942 1.68928 5.97675 1.96462 5.93342L5.27795 5.45275C5.52995 5.42675 5.75128 5.27342 5.86462 5.04675L7.32462 2.05341C7.35928 1.98675 7.40395 1.92541 7.45795 1.87341L7.51795 1.82675C7.54928 1.79208 7.58528 1.76341 7.62528 1.74008L7.69795 1.71341L7.81128 1.66675H8.09195C8.34262 1.69275 8.56328 1.84275 8.67862 2.06675L10.1579 5.04675C10.2646 5.26475 10.4719 5.41608 10.7113 5.45275L14.0246 5.93342C14.3046 5.97342 14.5386 6.16675 14.6313 6.43342C14.7186 6.70075 14.6433 6.99408 14.4379 7.18675L11.9446 9.54675Z"
              fill={filled ? "#E5BA10" : "#E5BA1040"}
            />
          </svg>
        );
      })}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="relative min-h-[220px] flex-1 rounded-xl bg-gray-0-white px-8 pb-8 pt-14 shadow-[0px_8px_32px_rgba(12,17,31,0.08)] md:min-h-[240px] md:px-6 md:pb-10 md:pt-16">
      <div className="absolute -top-8 left-8 h-[72px] w-[72px] overflow-hidden rounded-full border-[5px] border-gray-0-white shadow-[0px_4px_16px_rgba(12,17,31,0.12)] md:h-[84px] md:w-[84px]">
        <Image
          src={testimonial.avatarSrc}
          alt={testimonial.name}
          fill
          className="object-cover"
          sizes="84px"
        />
      </div>

      <div className="flex flex-col gap-3">
      <h3 className="m-0 text-[18px] font-bold leading-none text-gray-200 md:text-num-10">
          {testimonial.name}
        </h3>
        <StarRating rating={testimonial.rating} />
        <p className="m-0 text-[14px] italic leading-[180%] text-dimgray-200 md:text-num-12">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>
    </article>
  );
}

export default function TestimonialsSection({
  className = "",
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  const goPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#f3f3f3] px-5 py-16 md:px-8 md:py-20 ${className}`}
    >
      <div className="pointer-events-none absolute bottom-0 right-0 z-0">
        <Image
          src="/images/illustration-3.png"
          alt=""
          width={202}
          height={227}
          aria-hidden
          className="h-auto w-[80px] opacity-60 md:w-[150px]"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 flex items-center gap-5 md:gap-6 lg:order-1">
          <div className="flex shrink-0 flex-col gap-4">
            <button
              type="button"
              aria-label="Témoignage précédent"
              onClick={goPrevious}
              className="cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105"
            >
              <Image
                src="/images/up-arrow-green.png"
                alt=""
                width={45}
                height={90}
                className="h-16 w-12"
              />
            </button>
            <button
              type="button"
              aria-label="Témoignage suivant"
              onClick={goNext}
              className="cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105"
            >
              <Image
                src="/images/up-arrow-white.png"
                alt=""
                width={45}
                height={90}
                className="h-16 w-12"
              />
            </button>
          </div>

          <TestimonialCard testimonial={activeTestimonial} />
        </div>

        <header className="order-1 flex flex-col gap-4 text-left lg:order-2 lg:pl-4">
          <h2 className="m-0 text-[28px] font-bold leading-[130%] text-seagreen-100 md:text-[36px] lg:text-[40px]">
            Les utilisateurs témoignent
          </h2>
          <p className="m-0 max-w-[420px] text-[14px] leading-[180%] text-zinc-400 md:text-num-16">
            Apasih yang pelanggan kami rasakan ketika bersama BalonKUN, cek
            disamping ini yu!
          </p>
        </header>
      </div>
    </section>
  );
}
