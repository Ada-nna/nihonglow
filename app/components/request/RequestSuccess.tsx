"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface RequestSuccessProps {
  referenceCode: string;
  productName: string;
  onReset: () => void;
}

export const RequestSuccess = ({
  referenceCode,
  productName,
  onReset,
}: RequestSuccessProps) => {
  return (
    <div className="py-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFECE6] text-[#3D6B4F]">
        <CheckCircle2 className="h-6 w-6 stroke-[1.75]" />
      </div>

      <h2 className="mt-4 font-serif text-3xl font-semibold text-[#1C1C1C]">
        Quote Request Received
      </h2>
      <p className="mx-auto mt-2 max-w-sm font-sans text-sm text-[#6B6A66]">
        We&apos;ve logged your request for{" "}
        <span className="font-medium text-[#1C1C1C]">{productName}</span>.
      </p>

      <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-4 py-2 font-sans text-xs text-[#4A4A48]">
        Reference ID:
        <strong className="tracking-wider text-[#1C1C1C]">
          {referenceCode}
        </strong>
      </div>

      <p className="mx-auto mt-4 max-w-md font-sans text-xs leading-relaxed text-[#6B6A66]">
        We&apos;ll verify availability in Japan and follow up via email or
        WhatsApp with your NGN quote before Batch #01 closes on Jan 10.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
        >
          Request Another Item
        </button>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
        >
          Browse Batch #01
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};
