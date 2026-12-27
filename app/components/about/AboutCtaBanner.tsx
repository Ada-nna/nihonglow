import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const AboutCtaBanner = () => {
  return (
    <section className="w-full bg-[#FAF9F6] pb-20 pt-2">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#1C1C1C] p-8 text-[#FAF9F6] sm:flex-row sm:items-center sm:p-11">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to build your routine?
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-6 py-3 font-sans text-sm font-medium text-[#1C1C1C] transition-opacity hover:opacity-90"
            >
              Browse Batch #01
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/request"
              className="rounded-full border border-white/25 px-6 py-3 font-sans text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-white/10"
            >
              Request a Product
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
