import React from "react";
import { ShieldCheck } from "lucide-react";
import { QUOTE_STEPS } from "@/data/request";

export const RequestInfoPanel = () => {
  return (
    <div className="lg:col-span-5">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#EFECE6] px-3.5 py-1 font-sans text-xs font-medium text-[#4A4A48]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#3D6B4F]" />
        Quote First · Pay After Confirmation
      </span>

      <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#1C1C1C] sm:text-5xl">
        Request a Product
      </h1>
      <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
        Looking for a Japanese sunscreen, refill pouch, or pharmacy staple not
        on our Batch #01 shelf? Share the details and we&apos;ll send a custom
        Naira quote.
      </p>

      <div className="mt-8 space-y-5 rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]/70 p-6">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]">
          How Custom Sourcing Works
        </p>

        <ul className="space-y-4">
          {QUOTE_STEPS.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex gap-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#FAF9F6] text-[#3D6B4F]">
                <Icon className="h-4 w-4 stroke-[1.75]" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#1C1C1C]">
                  {title}
                </h2>
                <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#6B6A66]">
                  {detail}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-[#DEDAD2] pt-4 font-sans text-xs text-[#4A4A48]">
          <strong>Batch #01 Window:</strong> Closes Jan 10 · Est. Lagos Arrival
          Jan 25
        </div>
      </div>
    </div>
  );
};
