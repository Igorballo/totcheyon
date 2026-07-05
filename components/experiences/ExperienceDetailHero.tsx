import Image from "next/image";
import type { Experience } from "@/constants/experiences";

export type ExperienceDetailHeroProps = {
  experience: Experience;
  className?: string;
};

function splitDetailTitle(title: string) {
  const match = title.match(/^(.+?)\s*(\([^)]+\))\s*$/);

  if (!match) {
    return { main: title, suffix: null };
  }

  return { main: match[1].trim(), suffix: match[2] };
}

export default function ExperienceDetailHero({
  experience,
  className = "",
}: ExperienceDetailHeroProps) {
  const { main, suffix } = splitDetailTitle(experience.detailTitle);

  return (
    <section
      className={`relative w-full overflow-x-hidden bg-gray-0-white px-5 pb-24 pt-36 min-[926px]:px-8 min-[926px]:pb-32 min-[926px]:pt-44 ${className}`}
    >
      <div className="pointer-events-none absolute left-0 top-32 z-0 min-[926px]:top-40">
        <Image
          src="/images/illustration-1.png"
          alt=""
          width={173}
          height={184}
          aria-hidden
          className="h-auto w-[110px] opacity-60 md:w-[150px]"
        />
      </div>

      <div className="relative z-10 mx-auto mt-8 w-full max-w-[1240px] min-[926px]:mt-10">
        <div className="pointer-events-none absolute -left-16 top-1/2 z-0 h-[calc(100%+6rem)] -translate-y-1/2 md:-left-20 lg:-left-24 min-[926px]:h-[calc(100%+10rem)]">
          <Image
            src="/images/benin-map.png"
            alt=""
            width={554}
            height={1102}
            aria-hidden
            className="h-full w-auto opacity-80 [filter:invert(1)_grayscale(1)_brightness(0.38)_contrast(1.45)]"
          />
        </div>

        <article className="relative z-10 overflow-hidden rounded-[20px] bg-gray-0-white shadow-[0px_10px_40px_rgba(12,17,31,0.12)] md:rounded-xl">
          <div className="relative h-[180px] w-full sm:h-[240px] md:h-[300px]">
            <Image
              src={experience.imageSrc}
              alt={experience.detailTitle}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute left-6 top-6 flex items-center gap-[7px] rounded-num-100 bg-gray-1700 py-num-6 px-num-12 [backdrop-filter:blur(15px)]">
              <Image
                className="h-5 w-5 shrink-0"
                width={20}
                height={20}
                alt=""
                src="/fluent-location-16-filled.svg"
              />
              <span className="text-[15px] font-medium tracking-num-0_36 leading-[180%] text-gray-0-white">
                {experience.locationLabel}
              </span>
            </div>
          </div>

          <div className="bg-goldenrod-100 px-6 py-8 md:px-10 lg:px-12">
            <time className="text-[13px] leading-none text-dimgray-200 md:text-[14px] lg:text-[15px]">
              {experience.date}
            </time>

            <h1 className="m-0 mt-4 text-[24px] font-bold md:text-[32px] lg:text-sm">
              <span className="text-seagreen-100">{main}</span>
              {suffix ? (
                <span className="text-black">{` ${suffix}`}</span>
              ) : null}
            </h1>

            <p className="m-0 mt-5 max-w-[960px] text-[14px] leading-[175%] text-gray-200 md:text-[16px] md:leading-[180%] lg:text-[17px]">
              {experience.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
