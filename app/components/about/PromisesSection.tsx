import React from "react";
import { ReceiptText, RotateCcw, MessageSquareQuote } from "lucide-react";

const PROMISES = [
  {
    icon: ReceiptText,
    title: "Show our source",
    detail: "We keep the shop receipt for what we buy. Ask to see yours.",
  },
  {
    icon: RotateCcw,
    title: "Refund what we miss",
    detail: "If an item sells out, we refund you for that item.",
  },
  {
    icon: MessageSquareQuote,
    title: "Speak plainly",
    detail:
      "No miracle claims. Clear prices in naira and honest arrival estimates.",
  },
];

export const PromisesSection = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#6B6A66]">
            Standards
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1C1C]">
            What we promise
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROMISES.map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-7 sm:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#EFECE6] text-[#3D6B4F]">
                <Icon className="h-5 w-5 stroke-[1.75]" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1C1C1C]">
                {title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#6B6A66]">
                {detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
