"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, PackageCheck, Plane } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: PackageCheck,
    title: "Select & pay",
    description:
      "Pre-order from the Batch #01 and pay at checkout, or send a custom request for a quote first. Full refund if an item can't be sourced.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Sourced in Japan",
    description:
      "Once the pre-order window closes, we buy directly from trusted retailers in Japan.",
  },
  {
    number: "03",
    icon: Plane,
    title: "Shipped to Nigeria",
    description:
      "Air-shipped in one batch to Lagos, then dispatched nationwide across Nigeria with tracking.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="w-full border-b border-[#E8E5DF] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-20 sm:pb-14 lg:px-8">
        <div className="mb-4 inline-flex items-center rounded-full bg-[#EFECE6] px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#4A4A48]">
          The Pre-Order Process
        </div>

        <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl lg:text-5xl">
          How It Works
        </h2>

        <p className="mx-auto mt-3 max-w-xl font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
          Three simple steps from Japanese retailers to Nigeria.
        </p>
      </div>

      <div className="w-full border-y border-[#E8E5DF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E8E5DF] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col items-center px-6 py-12 text-center sm:px-8 sm:py-14 lg:px-12"
              >
                <span className="font-serif text-3xl font-normal tracking-tight text-[#B5B0A6]">
                  {step.number}
                </span>

                <div className="my-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#FFFFFF] text-[#1C1C1C]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                  {step.title}
                </h3>

                <p className="mt-2.5 max-w-xs font-sans text-sm leading-relaxed text-[#6B6A66]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 lg:px-8">
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#6B6A66] transition-colors hover:text-[#1C1C1C] sm:text-sm"
        >
          Learn more about our batch logistics
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks;
