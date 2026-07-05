"use client";

import type { ReactNode } from "react";
import Image from "next/image";

export type FooterType = {
  className?: string;
};

function FooterLink({
  className = "",
  children,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  return (
    <a
      href="#"
      aria-label={ariaLabel}
      onClick={(event) => event.preventDefault()}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </a>
  );
}

const menuItems = ["Home", "Mentors", "About us", "Contact us"] as const;

type DestinationCardProps = {
  name: string;
  src: string;
  className?: string;
};

function DestinationCard({ name, src, className = "" }: DestinationCardProps) {
  return (
    <FooterLink
      aria-label={name}
      className={`block rounded-num-18 shadow-[0_6px_8px_-2px_rgba(0,0,0,0.45)] transition-opacity hover:opacity-90 ${className}`}
    >
      <div className="relative h-full min-h-[88px] w-full overflow-hidden rounded-num-18 sm:min-h-[100px] min-[926px]:min-h-0">
        <Image
          src={src}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 450px) 50vw, 242px"
        />
        <div className="absolute inset-0 bg-black/30" />
        <h2 className="absolute inset-0 z-[1] m-0 flex items-center justify-center text-[21px] font-bold tracking-num-0_1 sm:text-[24px] min-[926px]:text-[28px] min-[1351px]:text-[35px]">
          {name}
        </h2>
      </div>
    </FooterLink>
  );
}

const Footer = ({ className = "" }: FooterType) => {
  return (
    <footer
      className={`relative flex w-full flex-col overflow-hidden bg-[#252525] ${className}`}
    >
      <div className="flex w-full items-start justify-center">
        <Image
          className="relative h-[30px] w-full max-w-full [filter:drop-shadow(0px_4px_4px_rgba(0,_0,_0,_0.25))]"
          loading="lazy"
          width={1057}
          height={30}
          sizes="100vw"
          alt=""
          src="/nav.svg"
        />
      </div>

      <div className="mx-auto flex w-full flex-col items-start gap-10 px-5 py-10 min-[926px]:flex-row min-[926px]:gap-12 min-[926px]:px-8 min-[926px]:py-12 min-[1351px]:px-14">
        <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-10 text-left text-num-16 text-gray-1300 min-[926px]:gap-12">
          <div className="flex w-full flex-col gap-8 min-[768px]:flex-row min-[768px]:gap-10 lg:gap-12">
            <div className="flex w-full max-w-[310px] shrink-0 flex-col items-start gap-6">
              <FooterLink>
                <Image
                  loading="lazy"
                  width={234}
                  height={55}
                  className="h-[34px] w-auto object-contain min-[926px]:h-[44px] min-[1351px]:h-[50px]"
                  alt="Totcheyon"
                  src="/logo@2x.png"
                />
              </FooterLink>
              <p className="m-0 leading-num-21">
                Lorem ipsum dolor sit amet consectetur. Enim nulla suscipit leo
                integer bibendum ultrices. Nulla sed arcu amet montes tellus sit
                sem quis.
              </p>
            </div>

            <div className="flex w-full flex-1 flex-wrap items-start gap-8 text-[19px] text-gray-0-white min-[480px]:gap-12 min-[926px]:justify-evenly min-[926px]:text-[24px]">
              <div className="flex min-w-[130px] flex-col items-start gap-6 min-[926px]:gap-8">
                <h3 className="m-0 text-[length:inherit] font-bold">Menus</h3>
                <nav className="flex flex-col items-start gap-4 text-num-16 min-[926px]:gap-6 min-[926px]:text-num-18">
                  {menuItems.map((item) => (
                    <FooterLink
                      key={item}
                      className="transition-opacity hover:opacity-80"
                    >
                      {item}
                    </FooterLink>
                  ))}
                </nav>
              </div>
              <div className="flex min-w-[130px] flex-col items-start gap-6 min-[926px]:gap-8">
                <h3 className="m-0 text-[length:inherit] font-bold">
                  Autres Menus
                </h3>
                <nav className="flex flex-col items-start gap-4 text-num-16 min-[926px]:gap-6 min-[926px]:text-num-18">
                  {menuItems.map((item) => (
                    <FooterLink
                      key={`autres-${item}`}
                      className="transition-opacity hover:opacity-80"
                    >
                      {item}
                    </FooterLink>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          <form className="flex w-full max-w-[360px] flex-col items-start gap-2 text-num-18">
            <div className="flex w-full items-center gap-2.5 overflow-hidden rounded-[80px] border border-gray-1200 py-3 pl-4 pr-6">
              <Image
                className="relative h-5 w-5 shrink-0"
                width={16}
                height={16}
                alt=""
                src="/vuesax/linear/sms-notification.svg"
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                required
                className="min-w-0 flex-1 border-0 bg-transparent text-num-16 font-bold text-gray-1300 outline-none placeholder:font-bold placeholder:text-gray-1300"
              />
            </div>
            <button
              type="submit"
              className="flex cursor-pointer items-center justify-center overflow-hidden rounded-[80px] border-0 bg-gray-0-white px-4.5 py-2 text-seagreen-100"
            >
              <span className="relative text-num-16 font-bold">Submit</span>
            </button>
          </form>

          <div className="relative z-10 w-full pt-4 min-[926px]:pt-6">
            <div className="mb-6 w-full border-t border-gray-1100" />
            <div className="flex flex-col items-start justify-between gap-5 text-num-16 text-gray-0-white min-[640px]:flex-row min-[640px]:items-center min-[926px]:text-num-18">
              <p className="m-0">© Totcheyon 2026. All Rights Reserved.</p>
              <div className="flex items-center gap-3 min-[926px]:gap-4">
                <FooterLink
                  aria-label="Twitter"
                  className="flex items-center justify-center rounded-num-60 border border-neutral-600 p-2.5 transition-opacity hover:opacity-80"
                >
                  <Image
                    className="h-5 w-5"
                    loading="lazy"
                    width={24}
                    height={24}
                    alt=""
                    src="/twitter.svg"
                  />
                </FooterLink>
                <FooterLink
                  aria-label="Facebook"
                  className="flex items-center justify-center rounded-num-60 border border-neutral-600 p-2.5 transition-opacity hover:opacity-80"
                >
                  <Image
                    className="h-5 w-5"
                    loading="lazy"
                    width={24}
                    height={24}
                    alt=""
                    src="/facebook.svg"
                  />
                </FooterLink>
                <FooterLink
                  aria-label="Instagram"
                  className="flex items-center justify-center rounded-num-60 border border-neutral-600 p-2.5 transition-opacity hover:opacity-80"
                >
                  <Image
                    className="h-5 w-5"
                    loading="lazy"
                    width={24}
                    height={24}
                    alt=""
                    src="/remix-icons/fill/logos/instagram-fill.svg"
                  />
                </FooterLink>
                <FooterLink
                  aria-label="LinkedIn"
                  className="flex items-center justify-center rounded-num-60 border border-neutral-600 p-2.5 transition-opacity hover:opacity-80"
                >
                  <Image
                    className="h-5 w-5"
                    loading="lazy"
                    width={24}
                    height={24}
                    alt=""
                    src="/Frame-1116607392.svg"
                  />
                </FooterLink>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden w-px shrink-0 self-stretch bg-gray-1100 min-[926px]:block" />

        <section className="flex w-full shrink-0 flex-col items-start gap-6 text-left text-[24px] text-whitesmoke-200 min-[926px]:max-w-[462px] min-[926px]:gap-12 min-[926px]:text-num-40">
          <div className="flex max-w-full flex-col items-start pl-0 min-[926px]:pl-5">
            <h2 className="m-0 text-[length:inherit] font-bold tracking-num-0_1 min-[926px]:text-num-32 min-[1351px]:text-num-40">
              Trending destinations
            </h2>
            <p className="m-0 mt-2 text-num-16 font-medium tracking-num-0_1 text-lightgray-100 min-[926px]:text-num-18">
              Most popular choices for travelers from Iran
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 text-[21px] sm:gap-4 min-[926px]:grid-cols-[1fr_0.82fr] min-[926px]:gap-x-[19px] min-[926px]:gap-y-[15px] min-[926px]:text-[35px]">
            <DestinationCard
              name="Ganvie"
              src="/images/footer/ganvie.png"
              className="min-[926px]:h-[110px]"
            />
            <DestinationCard
              name="Porto"
              src="/images/footer/porto.png"
              className="min-[926px]:row-span-2"
            />
            <DestinationCard
              name="Ouidah"
              src="/images/footer/ouidah.png"
              className="min-[926px]:h-[110px]"
            />
            <DestinationCard
              name="Save"
              src="/images/footer/save.png"
              className="min-[926px]:h-[110px]"
            />
            <DestinationCard
              name="Atacora"
              src="/images/footer/atacora.png"
              className="min-[926px]:h-[110px]"
            />
          </div>
        </section>
      </div>

      <div className="mt-auto flex w-full shrink-0 justify-center bg-[#252525] leading-[0]">
        <Image
          src="/images/footer/footer-bg3.jpg"
          alt=""
          width={677}
          height={80}
          className="pointer-events-none h-16 w-auto max-w-[min(100%,620px)] select-none object-contain object-bottom mix-blend-lighten sm:h-20 min-[926px]:h-24"
          loading="lazy"
        />
      </div>
    </footer>
  );
};

export default Footer;
