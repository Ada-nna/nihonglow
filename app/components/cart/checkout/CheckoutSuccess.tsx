"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SuccessCheck } from "@/components/ui/honest-success-check";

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
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const bankName = process.env.NEXT_PUBLIC_BANK_NAME || "Fidelity Bank";
  const accountName =
    process.env.NEXT_PUBLIC_ACCOUNT_NAME || "Okafor Cynthia Tokunbo";
  const accountNumber = process.env.NEXT_PUBLIC_ACCOUNT_NUMBER || "0123456789";

  const whatsappMessage = encodeURIComponent(
    `Hi Nihonglow! I just completed a bank transfer for my pre-order.\n\nOrder Ref: ${orderRef}\nEmail: ${email}\n\nI'll attach my payment receipt right here.`,
  );

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
    : "#";

  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] px-6 py-12 text-center sm:px-10">
      <div className="mx-auto flex items-center justify-center">
        <SuccessCheck
          key={orderRef}
          playKey={orderRef}
          size={56}
          color="#3D6B4F"
          background="#EFECE6"
          label="Pre-order confirmed"
        />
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

      {paymentMethod === "transfer" && (
        <div className="mt-6 rounded-2xl border border-[#DEDAD2] bg-[#EFECE6] p-5 text-left">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3D6B4F]">
            Bank Transfer Details
          </p>

          <dl className="mt-3 space-y-2 font-sans text-sm text-[#1C1C1C]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B6A66]">Bank</dt>
              <dd className="font-medium">{bankName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B6A66]">Account Name</dt>
              <dd className="font-medium">{accountName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#6B6A66]">Account Number</dt>
              <dd className="font-mono font-semibold tracking-wider">
                {accountNumber}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-[#DEDAD2] pt-2">
              <dt className="text-[#6B6A66]">Narration</dt>
              <dd className="font-mono font-semibold text-[#3D6B4F]">
                {orderRef}
              </dd>
            </div>
          </dl>

          <p className="mt-3 font-sans text-xs leading-relaxed text-[#6B6A66]">
            Use <strong className="text-[#1C1C1C]">{orderRef}</strong> as your
            transfer narration so we can match your payment quickly before the
            batch closes.
          </p>

          <a
            href={whatsappUrl}
            target={whatsappNumber ? "_blank" : undefined}
            rel={whatsappNumber ? "noopener noreferrer" : undefined}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3D6B4F] px-6 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-95"
          >
            <img
              src="/icons/whatsapp.png"
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain"
            />
            <span>Send Payment Receipt on WhatsApp</span>
          </a>
        </div>
      )}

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
