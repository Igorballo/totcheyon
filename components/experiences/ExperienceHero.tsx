import Image from "next/image";

export type ExperienceHeroProps = {
  className?: string;
};

export default function ExperienceHero({ className = "" }: ExperienceHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#252525] ${className}`}
    >
      <div className="relative min-h-[320px] w-full pt-14 min-[926px]:min-h-[380px] min-[926px]:pt-[104px] lg:min-h-[420px]">
        <Image
          src="/Rectangle 3672@2x.png"
          alt="Pirogues sur les eaux du Bénin"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex h-full min-h-[260px] flex-col items-center justify-center px-5 py-12 text-center min-[926px]:min-h-[276px] min-[926px]:py-16">
          <span className="mb-5 inline-flex rounded-full border border-white px-2.5 py-2 text-[13px] font-medium leading-none text-gray-0-white md:text-[14px]">
            15 sites à visiter
          </span>

          <h1 className="m-0 max-w-[720px] text-[32px] font-bold leading-[115%] text-goldenrod-100 md:text-[44px] lg:text-[52px]">
            Catalogue d&apos;Expériences
          </h1>

          <p className="m-0 mt-4 max-w-[560px] text-[16px] leading-[150%] text-gray-0-white md:text-[18px] lg:text-[20px]">
            Explorez l&apos;Afrique comme jamais auparavant !
          </p>
        </div>
      </div>
    </section>
  );
}
