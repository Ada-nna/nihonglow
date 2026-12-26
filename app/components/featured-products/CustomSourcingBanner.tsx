import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CustomSourcingBanner = () => {
  return (
    <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E8E5DF] bg-[#EFECE6]/70 px-6 py-6 text-center sm:flex-row sm:text-left">
      <div>
        <p className="font-serif text-lg font-semibold text-[#1C1C1C]">
          Looking for a specific Japanese product?
        </p>
        <p className="mt-0.5 font-sans text-xs text-[#6B6A66] sm:text-sm">
          Send us the product name or link and we&apos;ll reply with a quote for
          Batch #01.
        </p>
      </div>

      <Link
        href="/request"
        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-2.5 font-sans text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 sm:text-sm"
      >
        Request a Product
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
};
