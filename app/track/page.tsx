import React from "react";
import { TrackLookupForm } from "@/app/components/track/TrackLookupForm";
import { BatchTimeline } from "@/app/components/track/BatchTimeline";

const TrackOrderPage = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#3D6B4F]">
            Batch Logistics
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Track Your Order
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-sans text-sm text-[#6B6A66] sm:text-base">
            Enter your order or quote reference number, or follow the current
            Batch #01 procurement schedule below.
          </p>
        </div>

        <TrackLookupForm />
        <BatchTimeline />
      </div>
    </section>
  );
};

export default TrackOrderPage;
