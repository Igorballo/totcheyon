export type AudienceSectionProps = {
  className?: string;
};

type AudienceCard = {
  id: string;
  title: string;
  description: string;
  highlighted?: boolean;
  icon: "suitcase" | "book";
};

const audienceCards: AudienceCard[] = [
  {
    id: "touriste",
    title: "Touriste International",
    description:
      "From flights, stays, to sights, just count on our complete products.",
    highlighted: true,
    icon: "suitcase",
  },
  {
    id: "diaspora",
    title: "Diaspora Africaine",
    description:
      "Reconnecter avec vos racines culturelles et soutenir les artisans locaux",
    icon: "book",
  },
  {
    id: "mobilite",
    title: "Personne à mobilité réduite",
    description:
      "Que se soit les handicapées, les enfants, les veillards ou toutes personnes contraint par l'accesibilité",
    icon: "book",
  },
];

function SuitcaseIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M10 10V8.5C10 6.567 11.567 5 13.5 5H18.5C20.433 5 22 6.567 22 8.5V10"
        stroke="#0A8753"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="10"
        width="20"
        height="16"
        rx="3"
        stroke="#0A8753"
        strokeWidth="2"
      />
      <path
        d="M6 16H26"
        stroke="#0A8753"
        strokeWidth="2"
      />
      <circle cx="13" cy="20" r="1.5" fill="#0A8753" />
      <circle cx="19" cy="20" r="1.5" fill="#0A8753" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8 6C8 5.44772 8.44772 5 9 5H14.5C16.433 5 18 6.567 18 8.5V27L13 24L8 27V6Z"
        fill="#0A8753"
      />
      <path
        d="M18 8.5C18 6.567 19.567 5 21.5 5H23C23.5523 5 24 5.44772 24 6V27L19 24L18 24.5V8.5Z"
        fill="#0A8753"
        fillOpacity="0.75"
      />
      <path
        d="M20 6V14L22 13V7L20 6Z"
        fill="#E53935"
      />
    </svg>
  );
}

function AudienceCardItem({
  title,
  description,
  highlighted = false,
  icon,
  className = "",
}: Omit<AudienceCard, "id"> & { className?: string }) {
  return (
    <article
      className={`flex h-full min-w-0 flex-1 flex-col items-center rounded-[24px] px-5 py-8 text-center sm:px-6 sm:py-9 lg:rounded-num-32 lg:px-4 lg:py-10 ${className} ${
        highlighted
          ? "bg-[#E5BA10] shadow-[0px_8px_24px_rgba(229,_186,_16,_0.25)]"
          : "bg-gray-0-white shadow-[0px_0px_5px_5px_rgba(107,_107,_107,_0.05)]"
      }`}
    >
      <div
        className={`mb-5 flex h-16 w-16 items-center justify-center rounded-num-50 sm:h-[72px] sm:w-[72px] lg:mb-6 lg:h-20 lg:w-20 ${
          highlighted ? "bg-gray-0-white" : "bg-whitesmoke-100"
        }`}
      >
        {icon === "suitcase" ? <SuitcaseIcon /> : <BookIcon />}
      </div>

      <h3 className="m-0 mb-3 text-[20px] font-bold leading-tight font-golos-text text-gray-200 sm:text-[22px] lg:mb-4 lg:text-num-25">
        {title}
      </h3>

      <p
        className={`m-0 max-w-[320px] text-[15px] leading-[152%] font-inter sm:text-num-16 ${
          highlighted ? "text-gray-0-white" : "text-zinc-400"
        }`}
      >
        {description}
      </p>
    </article>
  );
}

export default function AudienceSection({ className = "" }: AudienceSectionProps) {
  return (
    <section
      className={`w-full bg-gray-0-white px-5 py-14 md:px-8 md:py-20 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {audienceCards.map((card, index) => (
          <AudienceCardItem
            key={card.id}
            {...card}
            className={
              audienceCards.length % 2 !== 0 && index === audienceCards.length - 1
                ? "sm:col-span-2 lg:col-span-1"
                : ""
            }
          />
        ))}
      </div>
    </section>
  );
}
