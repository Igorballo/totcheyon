export const experienceFilters = [
  "Tous",
  "Nature",
  "Gastronomie",
  "Culture",
  "Artisanat",
] as const;

export type ExperienceFilter = (typeof experienceFilters)[number];

export type ExperienceCategory = Exclude<ExperienceFilter, "Tous">;

export type Experience = {
  id: string;
  imageSrc: string;
  location: string;
  locationLabel: string;
  date: string;
  title: string;
  detailTitle: string;
  excerpt: string;
  description: string;
  authorName: string;
  authorAvatarSrc: string;
  category: ExperienceCategory;
  locked?: boolean;
};

export const experiences: Experience[] = [
  {
    id: "1",
    imageSrc: "/Rectangle 3672@2x.png",
    location: "Ganvié",
    locationLabel: "Ganvié",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "La cité lacustre de Ganvié",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Nature",
    locked: true,
  },
  {
    id: "2",
    imageSrc: "/images/vodou-days2.png",
    location: "Ouidah",
    locationLabel: "Ouidah",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Les traditions vodoun à Ouidah",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Culture",
  },
  {
    id: "3",
    imageSrc: "/images/vodou-days.png",
    location: "Porto-Novo",
    locationLabel: "Rivière noire",
    date: "Sep 08, 2026",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "La rivière noir (Porto-novo)",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Culture",
    locked: true,
  },
  {
    id: "4",
    imageSrc: "/images/we-love-eya.png",
    location: "Cotonou",
    locationLabel: "Cotonou",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Culture urbaine à Cotonou",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Artisanat",
  },
  {
    id: "5",
    imageSrc: "/image header@2x.png",
    location: "Ganvié",
    locationLabel: "Ganvié",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Pirogues et traditions lacustres",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Nature",
  },
  {
    id: "6",
    imageSrc: "/Rectangle 82@2x.png",
    location: "Abomey",
    locationLabel: "Abomey",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Palais royaux d'Abomey",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Culture",
    locked: true,
  },
  {
    id: "7",
    imageSrc: "/Rectangle 3671@2x.png",
    location: "Natitingou",
    locationLabel: "Natitingou",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Paysages de l'Atacora",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Nature",
  },
  {
    id: "8",
    imageSrc: "/Rectangle 6@2x.png",
    location: "Parakou",
    locationLabel: "Parakou",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Saveurs du nord béninois",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Gastronomie",
  },
  {
    id: "9",
    imageSrc: "/ganvie detou png 1@2x.png",
    location: "Save",
    locationLabel: "Save",
    date: "Sep 08, 2024",
    title: "Exclusive Atlantis Deal for Airline Staff",
    detailTitle: "Artisanat traditionnel à Savè",
    excerpt:
      "A round-up of our top posts this week and deals you may have missed.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    authorName: "Matt C",
    authorAvatarSrc: "/Ellipse 12@2x.png",
    category: "Artisanat",
    locked: true,
  },
];

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}
