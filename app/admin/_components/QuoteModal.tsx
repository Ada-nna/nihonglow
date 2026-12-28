"use client";

import React, { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { BATCH_01_INFO } from "@/data/batch";
import { cleanPhone, type RequestRow } from "./types";

type QuoteModalProps = {
  request: RequestRow | null;
  onClose: () => void;
  onQuoteSent: (id: string) => void;
};

export function QuoteModal({ request, onClose, onQuoteSent }: QuoteModalProps) {
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteNote, setQuoteNote] = useState("");

  if (!request) return null;

  const fullName = request.full_name || request.customer_name || "Customer";
  const firstName = fullName.split(" ")[0] || fullName;
  const product = request.product_name || "Requested item";
  const qty = request.quantity || 1;
  const numericPrice = Number(quoteAmount.replace(/[^\d]/g, ""));
  const formattedPrice =
    numericPrice > 0 ? `₦${numericPrice.toLocaleString()}` : "₦[Enter Price]";

  const message = [
    `Hi ${firstName}! Good news! We confirmed availability in Japan for *${product}* (Qty: ${qty}) under request *${request.reference_code}*.`,
    quoteNote.trim() ? `• *Details:* ${quoteNote.trim()}` : null,
    `• *Total Quote:* ${formattedPrice} _(includes Japan sourcing & shipping to Lagos; local dispatch is billed on arrival)_`,
    `• *${BATCH_01_INFO.name} Deadline:* ${BATCH_01_INFO.closes}`,
    `• *Est. Lagos Arrival:* ${BATCH_01_INFO.estArrival}`,
    `Reply *YES* to lock this in for ${BATCH_01_INFO.name} and I'll share payment details right away!`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const handleSend = () => {
    const waPhone = cleanPhone(request.whatsapp);
    if (!waPhone) return;

    const text = encodeURIComponent(message);
    window.open(
      `https://whatsapp.com{waPhone}&text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );

    onQuoteSent(request.id);
    setQuoteAmount("");
    setQuoteNote("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-6 shadow-xl">
        <div className="flex items-start justify-between border-b border-[#E8E5DF] pb-3">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-wider text-[#6B6A66]">
              {request.reference_code}
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
              Send Quote to {fullName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="rounded-full p-1 text-[#6B6A66] hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 font-sans text-xs">
          <div>
            <label className="mb-1 block font-medium text-[#1C1C1C]">
              Total Quote Price (NGN)
            </label>
            <input
              type="number"
              inputMode="numeric"
              placeholder="e.g. 28500"
              value={quoteAmount}
              onChange={(e) => setQuoteAmount(e.target.value)}
              className="w-full rounded-xl border border-[#E8E5DF] bg-white px-3 py-2 text-sm text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium text-[#1C1C1C]">
              Optional Size / Variant Note
            </label>
            <input
              type="text"
              placeholder="e.g. 400ml pump bottle · Fresh stock from Tokyo"
              value={quoteNote}
              onChange={(e) => setQuoteNote(e.target.value)}
              className="w-full rounded-xl border border-[#E8E5DF] bg-white px-3 py-2 text-xs text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
            />
          </div>

          <div>
            <p className="mb-1 font-medium text-[#6B6A66]">
              Live WhatsApp Preview
            </p>
            <div className="whitespace-pre-line rounded-xl border border-[#E8E5DF] bg-white p-3 text-[11px] leading-relaxed text-[#1C1C1C]">
              {message}
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#E8E5DF] bg-white px-4 py-2 font-sans text-xs font-medium text-[#4A4A48] hover:text-[#1C1C1C]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!quoteAmount.trim()}
            onClick={handleSend}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3D6B4F] px-4 py-2 font-sans text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Send on WhatsApp
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
