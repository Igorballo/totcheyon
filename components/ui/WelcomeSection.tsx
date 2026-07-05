import type { NextPage } from "next";
import Image from "next/image";

export type WelcomeSectionType = {
  className?: string;
};

const SIDE_MARGIN = 20;
const CONTENT_MAX_WIDTH = 1200;

const WelcomeSection: NextPage<WelcomeSectionType> = ({ className = "" }) => {
  return (
    <section
      className={`relative w-full overflow-hidden bg-gray-0-white py-16 md:py-20 ${className}`}
    >
      <div className="pointer-events-none absolute left-0 top-6 z-0 md:top-10">
        <Image
          src="/images/illustration-1.png"
          alt=""
          width={173}
          height={184}
          aria-hidden
          className="h-auto w-[120px] opacity-60 md:w-[150px]"
        />
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 z-0">
        <Image
          src="/images/illustration-2.png"
          alt=""
          width={302}
          height={327}
          aria-hidden
          className="h-auto w-[200px] opacity-60 md:w-[250px]"
        />
      </div>

      <div
        className="relative z-10 mx-auto"
        style={{
          width: `calc(100% - ${SIDE_MARGIN * 2}px)`,
          maxWidth: CONTENT_MAX_WIDTH,
        }}
      >
        <div className="flex flex-col items-center gap-12 md:gap-16">
          <header className="flex max-w-[760px] flex-col items-center gap-4 text-center">
            <h2 className="m-0 text-[28px] font-bold leading-[130%] tracking-[-0.4px] text-seagreen-100 md:text-[36px] lg:text-num-40">
              Bienvenue chez nous !
            </h2>
            <p className="m-0 max-w-[620px] text-[14px] leading-[180%] text-zinc-400 font-inter md:text-num-16">
              Images, sons et récits qui donnent vie à chaque lieu, <br /> pour une
              découverte qui marque les esprits.
            </p>
          </header>

          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <section className="text-left text-[14px] text-gray-1800 font-inter md:text-num-16 lg:text-num-18">
              <p className="m-0 leading-[180%]">
                Envie d&apos;évasion, d&apos;authenticité et de rencontres
                inoubliables ? Le Bénin vous ouvre ses portes pour un voyage
                immersif unique au cœur de l&apos;Afrique de l&apos;Ouest.
                Destination vibrante et encore préservée du tourisme de masse, ce
                pays fascinant vous invite à explorer ses contrastes saisissants.
                Du Sud mémoriel — où se côtoient la spectaculaire cité lacustre
                de Ganvié (la Venise africaine) et les rituels sacrés
                d&apos;Ouidah, berceau mondial du culte Vaudou — jusqu&apos;au
                Nord sauvage et ses majestueux châteaux de terre Tata Somba,
                chaque étape est une promesse de dépaysement total. Plongez dans
                l&apos;histoire glorieuse de l&apos;ancien royaume de Dahomey à
                Abomey, et laissez-vous conter l&apos;épopée des mythiques
                guerrières Amazones qui inspirent encore tout un peuple.
              </p>
            </section>

            <div className="hidden w-full min-w-0 lg:block">
              <Image
                src="/images/welcome-img.png"
                alt="Composition visuelle de la section Bienvenue"
                width={920}
                height={448}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1023px) 100vw, 560px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
