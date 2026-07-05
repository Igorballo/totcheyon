"use client";

import { useState } from "react";
import Image from "next/image";

export type ExperiencePricingSectionProps = {
  className?: string;
};

type BillingPeriod = "monthly" | "yearly";

type PricingPlan = {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  highlighted?: boolean;
};

const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 19,
    yearlyPrice: 190,
    description: "Unleash the power of automation with advanced tools.",
    features: ["Multi-step Zaps", "3 Premium Apps", "2 Users team", "3 Premium Apps"],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPrice: 54,
    yearlyPrice: 540,
    description: "Advanced tools to take your work to the next level.",
    features: [
      "Multi-step Zaps",
      "Unlimited Premium",
      "50 Users team",
      "Shared Workspace",
    ],
  },
  {
    id: "company",
    name: "Company",
    monthlyPrice: 89,
    yearlyPrice: 890,
    description: "Automation plus enterprise-grade features.",
    highlighted: true,
    features: [
      "Multi-step Zap",
      "Unlimited Premium",
      "Unlimited Users Team",
      "Advanced Admin",
      "Custom Data Retention",
    ],
  },
];

function PricingCard({
  plan,
  billingPeriod,
}: {
  plan: PricingPlan;
  billingPeriod: BillingPeriod;
}) {
  const price =
    billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  const periodLabel = billingPeriod === "monthly" ? "month" : "year";
  const highlighted = plan.highlighted;

  return (
    <article
      className={`relative flex w-full flex-col ${
        highlighted
          ? "z-10 rounded-[20px] bg-seagreen-100 px-6 py-8 text-gray-0-white shadow-[0px_16px_48px_rgba(10,135,83,0.35)] md:px-8 md:py-10 lg:py-12"
          : "bg-transparent px-1 py-6 text-gray-200 sm:px-2 md:px-4 md:py-8"
      }`}
    >
      {highlighted ? (
        <span className="absolute right-5 top-5 rounded-full bg-black px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-goldenrod-100 md:text-[10px]">
          Most Popular
        </span>
      ) : null}

      <p className="m-0 flex items-baseline gap-1">
        <span
          className={`text-[32px] font-bold leading-none md:text-[38px] ${
            highlighted ? "text-gray-0-white" : "text-darkslateblue-100"
          }`}
        >
          ${price}
        </span>
        <span
          className={`text-[14px] md:text-num-16 ${
            highlighted ? "text-white/85" : "text-dimgray-200"
          }`}
        >
          /{periodLabel}
        </span>
      </p>

      <h3
        className={`m-0 mt-3 text-[22px] font-bold leading-tight md:text-[26px] ${
          highlighted ? "text-gray-0-white" : "text-darkslateblue-100"
        }`}
      >
        {plan.name}
      </h3>

      <p
        className={`m-0 mt-2 text-[14px] leading-[150%] md:text-num-16 ${
          highlighted ? "text-white/90" : "text-dimgray-200"
        }`}
      >
        {plan.description}
      </p>

      <ul className="m-0 mt-6 flex flex-1 list-none flex-col gap-3 p-0">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Image
              src={highlighted ? "/check-circle-1.svg" : "/check-circle-12.svg"}
              alt=""
              width={20}
              height={20}
              aria-hidden
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <span
              className={`text-[14px] leading-[150%] md:text-num-16 ${
                highlighted ? "text-white/95" : "text-dimgray-200"
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`mt-8 w-full cursor-pointer rounded-[10px] border-0 py-3.5 text-[14px] font-semibold text-gray-0-white transition-opacity hover:opacity-90 md:mt-10 md:text-num-16 ${
          highlighted ? "bg-goldenrod-100" : "bg-[#8B7E6A]"
        }`}
      >
        Choose plan
      </button>
    </article>
  );
}

export default function ExperiencePricingSection({
  className = "",
}: ExperiencePricingSectionProps) {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");

  return (
    <section
      className={`relative w-full overflow-x-hidden bg-gray-0-white pb-20 pt-10 md:pb-24 md:pt-14 ${className}`}
    >
      <div className="pointer-events-none absolute bottom-0 right-0 z-20">
        <Image
          src="/images/illustration-2.png"
          alt=""
          width={302}
          height={327}
          aria-hidden
          className="h-auto w-[140px] opacity-70 md:w-[200px] lg:w-[250px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1300px] px-5 md:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="max-w-[520px]">
            <h2 className="m-0 text-[26px] font-bold leading-[130%] text-darkslateblue-100 sm:text-[28px] md:text-[36px]">
              Plans &amp; Pricing
            </h2>
            <p className="m-0 mt-2 text-[14px] leading-[160%] text-dimgray-200 md:text-num-16">
              Whether your time-saving automation needs are large or small,
              we&apos;re here to help you scale.
            </p>
          </div>

          <div className="flex w-fit max-w-full shrink-0 items-stretch overflow-hidden rounded-[44px] bg-whitesmoke-100 p-1">
            <button
              type="button"
              onClick={() => setBillingPeriod("monthly")}
              className={`cursor-pointer rounded-[40px] border-0 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors md:px-6 md:py-2.5 md:text-[13px] ${
                billingPeriod === "monthly"
                  ? "bg-gradient-to-b from-[#f9ec7c] to-[#f5b100] text-gray-600 shadow-[0px_2px_8px_rgba(229,186,16,0.25)]"
                  : "bg-transparent text-darkslateblue-100 hover:bg-white/60"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod("yearly")}
              className={`cursor-pointer rounded-[40px] border-0 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors md:px-6 md:py-2.5 md:text-[13px] ${
                billingPeriod === "yearly"
                  ? "bg-gradient-to-b from-[#f9ec7c] to-[#f5b100] text-gray-600 shadow-[0px_2px_8px_rgba(229,186,16,0.25)]"
                  : "bg-transparent text-darkslateblue-100 hover:bg-white/60"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 w-full sm:mt-10 md:mt-14">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-0 z-0 bg-[#FFF9D8] md:top-[168px] lg:top-[192px]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-[1300px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-6 pb-8 pt-2 sm:gap-8 sm:pb-10 md:grid-cols-3 md:items-end md:gap-6 md:pb-10 md:pt-36 lg:gap-8 lg:pt-32 lg:pb-12">
            {plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                billingPeriod={billingPeriod}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
