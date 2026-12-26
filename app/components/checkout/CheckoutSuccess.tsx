"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface CheckoutSuccessProps {
  orderRef: string;
  email: string;
  paymentMethod: "transfer" | "paystack";
}

export const CheckoutSuccess = ({
  orderRef,
  email,
  paymentMethod,
}: CheckoutSuccessProps) => {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] px-6 py-12 text-center sm:px-10">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFECE6] text-[#3D6B4F]">
        <CheckCircle2 className="h-6 w-6 stroke-[1.75]" />
      </div>

      <p className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#3D6B4F]">
        Batch #01 Reservation Logged
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1C1C1C] sm:text-4xl">
        Pre-Order Confirmed
      </h1>

      <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-4 py-2 font-sans text-xs text-[#4A4A48]">
        Order Reference:
        <strong className="tracking-wider text-[#1C1C1C]">{orderRef}</strong>
      </div>

      <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-[#6B6A66]">
        {paymentMethod === "transfer"
          ? `We've sent bank transfer instructions to ${email}. Complete payment before Batch #01 closes on Jan 10 to lock in your items.`
          : `A payment confirmation has been sent to ${email}. Your items are queued for retail sourcing in Japan.`}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/track"
          className="inline-flex items-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
        >
          Track Batch #01
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
        >
          Continue Browsing
        </Link>
      </div>
    </div>
  );
};
