"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

export type FaqSignupSectionProps = {
  className?: string;
};

const tabs = ["General", "Features", "Resources"] as const;
type Tab = (typeof tabs)[number];

type FaqItem = {
  id: string;
  iconSrc: string;
  question: string;
  answer: string;
  category: Tab;
  column: "left" | "right";
};

const faqItems: FaqItem[] = [
  {
    id: "1",
    iconSrc: "/Line Rounded/Info.svg",
    question: "Why is Webflow the best nocode tool?",
    answer:
      "Nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    category: "General",
    column: "left",
  },
  {
    id: "2",
    iconSrc: "/Line Rounded/Calendar.svg",
    question: "When did Webflow was founded?",
    answer:
      "Webflow a été fondé en 2013 pour permettre aux créateurs de concevoir des sites professionnels sans écrire de code.",
    category: "General",
    column: "left",
  },
  {
    id: "3",
    iconSrc: "/Line Rounded/Settings.svg",
    question: "Is NoCode the future of the web?",
    answer:
      "Le no-code ouvre la création web à davantage de personnes tout en accélérant la mise en ligne de produits digitaux.",
    category: "General",
    column: "left",
  },
  {
    id: "4",
    iconSrc: "/Line Rounded/Flag.svg",
    question: "How to launch a Webflow website?",
    answer:
      "Créez votre design, connectez votre domaine, puis publiez en un clic depuis le panneau d'hébergement Webflow.",
    category: "General",
    column: "right",
  },
  {
    id: "5",
    iconSrc: "/Line Rounded/User.svg",
    question: "Who founded BRIX Templates?",
    answer:
      "BRIX Templates a été créé par une équipe de designers et développeurs spécialisés dans les interfaces Webflow.",
    category: "General",
    column: "right",
  },
  {
    id: "6",
    iconSrc: "/Line-Rounded-Home.svg",
    question: "Who are the Webflow founders?",
    answer:
      "Webflow a été cofondé par Vlad Magdalin, Sergie Magdalin et Bryant Chou.",
    category: "General",
    column: "right",
  },
  {
    id: "7",
    iconSrc: "/Line Rounded/Info.svg",
    question: "Comment utiliser la carte interactive Totcheyon ?",
    answer:
      "Explorez les destinations, filtrez par région et accédez aux fiches détaillées en un clic sur chaque point d'intérêt.",
    category: "Features",
    column: "left",
  },
  {
    id: "8",
    iconSrc: "/Line Rounded/Calendar.svg",
    question: "Puis-je réserver une visite guidée ?",
    answer:
      "Oui, chaque destination propose des expériences réservables directement depuis la marketplace.",
    category: "Features",
    column: "left",
  },
  {
    id: "9",
    iconSrc: "/Line Rounded/Settings.svg",
    question: "La plateforme est-elle disponible sur mobile ?",
    answer:
      "Totcheyon est entièrement responsive et optimisé pour smartphone, tablette et ordinateur.",
    category: "Features",
    column: "left",
  },
  {
    id: "10",
    iconSrc: "/Line Rounded/Flag.svg",
    question: "Quelles langues sont supportées ?",
    answer:
      "L'interface est disponible en français et d'autres langues seront ajoutées progressivement.",
    category: "Features",
    column: "right",
  },
  {
    id: "11",
    iconSrc: "/Line Rounded/User.svg",
    question: "Comment créer un compte utilisateur ?",
    answer:
      "Remplissez le formulaire ci-dessous ou cliquez sur S'inscrire dans la barre de navigation.",
    category: "Features",
    column: "right",
  },
  {
    id: "12",
    iconSrc: "/Line-Rounded-Home.svg",
    question: "Puis-je sauvegarder mes destinations favorites ?",
    answer:
      "Votre compte vous permet d'enregistrer vos lieux préférés et de retrouver vos parcours.",
    category: "Features",
    column: "right",
  },
  {
    id: "13",
    iconSrc: "/Line Rounded/Info.svg",
    question: "Où trouver les guides de voyage ?",
    answer:
      "Consultez la section Ressources pour accéder aux articles, cartes et conseils pratiques.",
    category: "Resources",
    column: "left",
  },
  {
    id: "14",
    iconSrc: "/Line Rounded/Calendar.svg",
    question: "Comment contacter le support ?",
    answer:
      "Utilisez le bouton Contacter ou écrivez-nous via le formulaire d'inscription.",
    category: "Resources",
    column: "left",
  },
  {
    id: "15",
    iconSrc: "/Line Rounded/Settings.svg",
    question: "Proposez-vous des ressources pour les pros ?",
    answer:
      "Des outils et contenus dédiés aux partenaires et professionnels du tourisme sont en préparation.",
    category: "Resources",
    column: "left",
  },
  {
    id: "16",
    iconSrc: "/Line Rounded/Flag.svg",
    question: "Puis-je partager mes expériences ?",
    answer:
      "La communauté Totcheyon permet bientôt de publier avis, photos et recommandations.",
    category: "Resources",
    column: "right",
  },
  {
    id: "17",
    iconSrc: "/Line Rounded/User.svg",
    question: "Comment devenir partenaire ?",
    answer:
      "Contactez notre équipe pour intégrer vos offres et services sur la plateforme.",
    category: "Resources",
    column: "right",
  },
  {
    id: "18",
    iconSrc: "/Line-Rounded-Home.svg",
    question: "Où suivre les actualités Totcheyon ?",
    answer:
      "Retrouvez nos dernières nouvelles dans la section Actualités de la page d'accueil.",
    category: "Resources",
    column: "right",
  },
];

function MinusIcon({ stroke = "#0A8753" }: { stroke?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M2.5 7H11.5"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className={`rounded-[16px] transition-colors ${
        isOpen
          ? "bg-whitesmoke-100 shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.05)]"
          : "bg-gray-0-white shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.05)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent px-5 py-5 text-left md:px-6"
      >
        <Image
          src={item.iconSrc}
          alt=""
          width={21}
          height={21}
          aria-hidden
          className={`h-[21px] w-[21px] shrink-0 ${
            isOpen ? "" : "opacity-80"
          }`}
        />

        <span
          className={`flex-1 text-[15px] font-semibold leading-[140%] md:text-num-16 ${
            isOpen ? "text-seagreen-100" : "text-gray-200"
          }`}
        >
          {item.question}
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center ${
            isOpen
              ? "rounded-[6px] bg-seagreen-100"
              : "rounded-full bg-whitesmoke-200"
          }`}
        >
          {isOpen ? (
            <MinusIcon stroke="#FFFFFF" />
          ) : (
            <Image
              src="/Line Rounded/Add.svg"
              alt=""
              width={21}
              height={21}
              aria-hidden
              className="h-[18px] w-[18px]"
            />
          )}
        </span>
      </button>

      {isOpen ? (
        <p className="m-0 px-5 pb-5 pl-[52px] text-[14px] leading-[170%] text-dimgray-200 md:px-6 md:pb-6 md:pl-[58px] md:text-num-16">
          {item.answer}
        </p>
      ) : null}
    </article>
  );
}

export default function FaqSignupSection({ className = "" }: FaqSignupSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>("General");
  const [openItemId, setOpenItemId] = useState("");

  const visibleItems = useMemo(
    () => faqItems.filter((item) => item.category === activeTab),
    [activeTab],
  );

  const leftItems = visibleItems.filter((item) => item.column === "left");
  const rightItems = visibleItems.filter((item) => item.column === "right");

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setOpenItemId("");
  };

  return (
    <section className={`w-full bg-gray-0-white ${className}`}>
      <div className="relative overflow-hidden px-5 py-16 md:px-8 md:py-20">
        <div className="pointer-events-none absolute left-0 top-8 z-0 hidden md:block">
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
          <header className="flex max-w-[720px] flex-col items-center gap-3 text-center">
            <h2 className="m-0 text-[28px] font-bold leading-[1.2] md:text-[36px] lg:text-num-45">
              <span className="text-gray-200">FAQS </span>
              <span className="text-seagreen-100">Totcheyon</span>
            </h2>
            <p className="m-0 text-[14px] leading-[152%] text-zinc-400 md:text-num-16">
              Les questions les plus fréquemment posées
            </p>
          </header>

          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-44 lg:gap-y-6">
            <div className="flex flex-col gap-5">
              <div
                className="flex w-full max-w-[360px] items-stretch overflow-hidden rounded-[44px] bg-whitesmoke-100 p-1"
                role="tablist"
                aria-label="Catégories FAQ"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;

                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabChange(tab)}
                      className={`flex-1 rounded-[40px] px-3 py-2 text-[14px] font-medium leading-[180%] text-gray-600 cursor-pointer border-0 whitespace-nowrap transition-colors md:text-num-16 ${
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

              <div className="flex flex-col gap-4">
                {leftItems.map((item) => (
                  <FaqAccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openItemId === item.id}
                    onToggle={() =>
                      setOpenItemId((current) =>
                        current === item.id ? "" : item.id,
                      )
                    }
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:pt-[52px]">
              {rightItems.map((item) => (
                <FaqAccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openItemId === item.id}
                  onToggle={() =>
                    setOpenItemId((current) =>
                      current === item.id ? "" : item.id,
                    )
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden pb-16 md:pb-20">
        <div className="pointer-events-none absolute bottom-0 right-0 z-0">
          <Image
            src="/images/illustration-2.png"
            alt=""
            width={302}
            height={327}
            aria-hidden
            className="h-auto w-[160px] opacity-70 md:w-[200px] lg:w-[250px]"
          />
        </div>

        <div className="relative z-10 px-5 md:px-8">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="relative overflow-hidden rounded-[28px] bg-goldenrod-100 px-6 py-10 shadow-[0px_8px_32px_rgba(229,186,16,0.25)] md:rounded-[32px] md:px-10 md:py-12 lg:px-14">
            <div className="pointer-events-none absolute -left-14 -top-14 h-36 w-36 rounded-full bg-seagreen-100 md:h-44 md:w-44" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-seagreen-100 md:h-40 md:w-40" />
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-56 -translate-x-1/2 translate-y-1/2 rounded-full bg-seagreen-100 md:h-36 md:w-72" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col gap-4 text-left">
                <h3 className="m-0 text-[24px] font-bold leading-[130%] text-gray-0-white md:text-[30px] lg:text-[34px]">
                  Creez votre compte des maintenant
                </h3>
                <p className="m-0 max-w-[420px] text-[14px] leading-[170%] text-white/90 md:text-num-16">
                  Rejoignez une communaute passionnee par la decouverte et la
                  culture beninoise.
                </p>
              </div>

              <form
                className="flex flex-col gap-4"
                onSubmit={(event) => event.preventDefault()}
              >
                <label className="relative block">
                  <span className="sr-only">Nom</span>
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                    <Image
                      src="/Line Rounded/User.svg"
                      alt=""
                      width={21}
                      height={21}
                      aria-hidden
                      className="h-[18px] w-[18px] brightness-0 invert"
                    />
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nom"
                    className="w-full rounded-[14px] border border-white/50 bg-transparent py-3.5 pl-12 pr-4 text-[14px] text-gray-0-white outline-none placeholder:text-white/80 md:text-num-16"
                  />
                </label>

                <label className="relative block">
                  <span className="sr-only">Email</span>
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                    <Image
                      src="/vuesax/linear/sms-notification.svg"
                      alt=""
                      width={19}
                      height={17}
                      aria-hidden
                      className="h-[17px] w-[19px]"
                    />
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full rounded-[14px] border border-white/50 bg-transparent py-3.5 pl-12 pr-4 text-[14px] text-gray-0-white outline-none placeholder:text-white/80 md:text-num-16"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 w-fit cursor-pointer rounded-full border-0 bg-gray-0-white px-8 py-3 text-[14px] font-semibold text-gray-200 transition-opacity hover:opacity-90 md:text-num-16"
                >
                  Envoyer
                </button>
              </form>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
