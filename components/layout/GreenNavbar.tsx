"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type GreenNavbarProps = {
  className?: string;
  activePage?: "home" | "about" | "experiences" | "news" | "contact";
};

const navLinks = [
  { label: "Acceuil", href: "/", page: "home" as const },
  { label: "A propos", href: "#", page: "about" as const },
  { label: "Expériences", href: "/experiences", page: "experiences" as const },
  { label: "Actualités", href: "#", page: "news" as const },
  { label: "Contact", href: "#", page: "contact" as const },
];

const utilityIcons = [
  { src: "/Link - icon2.svg", label: "Rechercher" },
  { src: "/Link - icon.svg", label: "Langue" },
  { src: "/Link - icon3.svg", label: "Profil" },
] as const;

function GreenNavBand({ activePage = "home" }: { activePage?: GreenNavbarProps["activePage"] }) {
  return (
    <div className="relative mx-auto h-[76px] w-full max-w-[640px] min-[1351px]:h-[104px] min-[1351px]:max-w-[920px]">
      <svg
        viewBox="0 0 1071 38"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full [filter:drop-shadow(0px_4px_4px_rgba(0,_0,_0,_0.25))]"
        aria-hidden
      >
        <path
          d="M6.51079 1.66096e-05C-46.7163 -1.25717e-05 764 1.3279e-05 764 1.3279e-05L764 30C764 30 259.008 30 173.741 30C88.4745 30 116.096 7.66888e-05 6.51079 1.66096e-05Z"
          fill="#0A8753"
        />
        <path
          d="M1064.49 1.3893e-05C1117.72 -1.52883e-05 307 1.05629e-05 307 1.05629e-05L307 30C307 30 811.992 30 897.259 30C982.525 30 954.904 7.39723e-05 1064.49 1.3893e-05Z"
          fill="#0A8753"
        />
      </svg>

      <nav
        className="absolute inset-x-0 top-0 z-10 flex h-[78.947%] items-center justify-center gap-4 whitespace-nowrap px-4 min-[1100px]:gap-6 min-[1100px]:px-6 min-[1351px]:gap-8 min-[1351px]:px-8 min-[1500px]:gap-12 min-[1500px]:px-10"
        aria-label="Navigation principale"
      >
        {navLinks.map((link) => {
          const isActive = link.page === activePage;

          return (
            <Link
              key={link.label}
              href={link.href}
              className={`shrink-0 leading-none tracking-[0.02em] transition-opacity hover:opacity-85 font-inter text-[13px] min-[1100px]:text-[14px] min-[1351px]:text-[17px] ${
                isActive
                  ? "font-semibold text-[#E5BA10]"
                  : "font-medium text-gray-0-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function NavLinkList({
  onNavigate,
  className = "",
  activePage = "home",
}: {
  onNavigate?: () => void;
  className?: string;
  activePage?: GreenNavbarProps["activePage"];
}) {
  return (
    <ul className={`m-0 flex list-none flex-col gap-1 p-0 ${className}`}>
      {navLinks.map((link) => {
        const isActive = link.page === activePage;

        return (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className={`block rounded-xl px-4 py-3 text-[16px] font-inter transition-colors hover:bg-white/10 ${
                isActive
                  ? "font-semibold text-[#E5BA10]"
                  : "font-medium text-gray-0-white"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function GreenNavbar({
  className = "",
  activePage = "home",
}: GreenNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 926px)");

    const handleChange = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full ${className}`}
        role="banner"
      >
        <div className="mx-auto flex h-[56px] w-full max-w-[1664px] items-center justify-between gap-3 px-4 min-[926px]:h-[104px] min-[926px]:gap-4 min-[926px]:px-8 min-[1351px]:px-14">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Totcheyon"
          >
            <Image
              src="/logo@2x.png"
              alt="Totcheyon"
              width={234}
              height={55}
              className="h-[34px] w-auto object-contain min-[926px]:h-[44px] min-[1351px]:h-[50px]"
              priority
            />
          </Link>

          <div className="hidden min-w-0 min-[926px]:flex min-[926px]:flex-1 min-[926px]:items-center min-[926px]:justify-center">
            <GreenNavBand activePage={activePage} />
          </div>

          <div className="flex shrink-0 items-center gap-1.5 min-[926px]:gap-2.5 min-[1351px]:gap-3">
            {utilityIcons.map((icon, index) => (
              <button
                key={icon.label}
                type="button"
                aria-label={icon.label}
                className={`hidden cursor-pointer border-0 bg-transparent p-0 transition-transform hover:scale-105 min-[926px]:block ${
                  index === 2 ? "min-[926px]:hidden min-[1100px]:block" : ""
                }`}
              >
                <Image
                  src={icon.src}
                  alt=""
                  width={40}
                  height={40}
                  className="h-8 w-8 min-[1100px]:h-9 min-[1100px]:w-9 min-[1351px]:h-10 min-[1351px]:w-10"
                />
              </button>
            ))}

            <button
              type="button"
              className="hidden cursor-pointer items-center gap-2 rounded-[22px] bg-[#075f3d] px-3 py-2 text-[12px] font-medium leading-none text-gray-0-white transition-opacity hover:opacity-90 min-[926px]:flex min-[1100px]:px-4 min-[1100px]:py-2.5 min-[1100px]:text-[13px] min-[1351px]:gap-2.5 min-[1351px]:px-5 min-[1351px]:py-3 min-[1351px]:text-num-14 font-inter"
            >
              <Image
                src="/Iconly-Regular-Outline-Bag@2x.png"
                alt=""
                width={18}
                height={18}
                className="h-[16px] w-[16px] min-[1351px]:h-[18px] min-[1351px]:w-[18px] brightness-0 invert"
              />
              <span className="hidden min-[1351px]:inline">Boutique.bj</span>
              <span className="min-[1351px]:hidden">Boutique</span>
            </button>

            <button
              type="button"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 min-[926px]:hidden"
            >
              <span
                className={`absolute h-0.5 w-5 bg-white transition-transform ${
                  isMenuOpen ? "rotate-45" : "-translate-y-[6px]"
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 bg-white transition-opacity ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 bg-white transition-transform ${
                  isMenuOpen ? "-rotate-45" : "translate-y-[6px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div
          id="mobile-nav-panel"
          className="fixed inset-0 z-[70] min-[926px]:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <button
            type="button"
            aria-label="Fermer le menu"
            className="absolute inset-0 cursor-pointer border-0 bg-black/55 backdrop-blur-[2px]"
            onClick={closeMenu}
          />

          <div className="absolute inset-x-4 top-[72px] overflow-hidden rounded-[24px] bg-[#075f3d] shadow-[0_24px_48px_rgba(0,0,0,0.35)]">
            <div className="border-b border-white/10 px-4 py-4">
              <NavLinkList onNavigate={closeMenu} activePage={activePage} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
              <div className="flex items-center gap-2">
                {utilityIcons.map((icon) => (
                  <button
                    key={icon.label}
                    type="button"
                    aria-label={icon.label}
                    className="cursor-pointer border-0 bg-transparent p-0"
                  >
                    <Image
                      src={icon.src}
                      alt=""
                      width={40}
                      height={40}
                      className="h-9 w-9"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="flex cursor-pointer items-center gap-2 rounded-[22px] bg-seagreen-100 px-4 py-2.5 text-[13px] font-medium text-gray-0-white font-inter"
              >
                <Image
                  src="/Iconly-Regular-Outline-Bag@2x.png"
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] brightness-0 invert"
                />
                Boutique.bj
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
