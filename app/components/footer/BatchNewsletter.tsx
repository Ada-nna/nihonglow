"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export const BatchNewsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: Connect to Supabase newsletter table
    setSubmitted(true);
    setEmail("");
  };

  if (submitted) {
    return (
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#3D6B4F]/30 bg-[#FAF9F6] px-4 py-2 font-sans text-xs font-medium text-[#3D6B4F]">
        <Check className="h-3.5 w-3.5" />
        You&apos;re on the list for Batch #02 alerts.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 max-w-sm">
      <label htmlFor="footer-email" className="sr-only">
        Email address for batch notifications
      </label>
      <div className="flex items-center rounded-full border border-[#D8D3C9] bg-[#FAF9F6] p-1 pl-4 transition-colors focus-within:border-[#1C1C1C]">
        <input
          id="footer-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email for next batch alerts"
          className="w-full bg-transparent font-sans text-xs text-[#1C1C1C] placeholder:text-[#8E8D88] focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          aria-label="Subscribe to batch alerts"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C1C1C] text-[#FAF9F6] transition-opacity hover:opacity-90"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-2 font-sans text-[11px] text-[#6B6A66]">
        No spam. Just open/close dates and restock notes.
      </p>
    </form>
  );
};
