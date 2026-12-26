"use client";

import React, { useState } from "react";
import { Search, CheckCircle2 } from "lucide-react";

interface LookupResult {
  reference: string;
  batch: string;
  stage: string;
  note: string;
}

export const TrackLookupForm = () => {
  const [reference, setReference] = useState("");
  const [result, setResult] = useState<LookupResult | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reference.trim().toUpperCase();
    if (!trimmed) return;

    const isQuote = trimmed.startsWith("NG-REQ");
    setResult({
      reference: trimmed,
      batch: "Batch #01",
      stage: isQuote
        ? "Quote Review (Pending Stock Check)"
        : "Pre-Order Window Open",
      note: isQuote
        ? "We verify Japanese retail stock within 24–48 hours and send an all-in Naira quote before any payment."
        : "Your reservation is queued under Batch #01 (closes Jan 10). Live milestone updates will sync once order tracking is connected.",
    });
  };

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2.5 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6A66]" />
          <input
            type="text"
            required
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g., NG-B01-482910 or NG-REQ-123456"
            className="w-full rounded-full border border-[#E8E5DF] bg-[#FFFFFF] py-3 pl-11 pr-4 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
        >
          Check Status
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl border border-[#3D6B4F]/30 bg-[#EFECE6] p-5 text-left">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3D6B4F]" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-sans text-xs font-semibold tracking-wider text-[#1C1C1C]">
                  {result.reference}
                </span>
                <span className="rounded-full bg-[#FAF9F6] px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-[#3D6B4F]">
                  {result.batch}
                </span>
              </div>
              <p className="mt-1 font-serif text-lg font-semibold text-[#1C1C1C]">
                {result.stage}
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#4A4A48]">
                {result.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
