import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

export const FaqHeader = () => {
  return (
    <div className="lg:col-span-5">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EFECE6] px-3.5 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#4A4A48]">
        <ShieldCheck className="h-3.5 w-3.5 stroke-[1.75]" />
        Trust & Transparency
      </div>

      <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
        Frequently Asked Questions
      </h2>

      <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
        Everything you need to know about our sourcing process, payment
        protection, and batch delivery timelines.
      </p>

      <div className="mt-8 rounded-2xl border border-[#E8E5DF] bg-[#EFECE6]/70 p-5">
        <p className="font-serif text-base font-semibold text-[#1C1C1C]">
          Still have a question?
        </p>
        <p className="mt-1 font-sans text-xs leading-relaxed text-[#6B6A66] sm:text-sm">
          Need help picking a sunscreen or checking if a product can ship in
          Batch #01?
        </p>
        <Link
          href="/request"
          className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#1C1C1C] underline-offset-4 hover:underline sm:text-sm"
        >
          Send us a message
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};