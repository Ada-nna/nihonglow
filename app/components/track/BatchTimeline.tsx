import React from "react";
import { ShoppingBag, PackageCheck, Plane, Truck } from "lucide-react";
import { BATCH_01_INFO, BATCH_MILESTONES } from "@/data/batch";

const MILESTONE_ICONS: Record<string, React.ElementType> = {
  "preorder-window": ShoppingBag,
  "retail-sourcing": PackageCheck,
  "air-dispatch": Plane,
  "local-delivery": Truck,
};

export const BatchTimeline = () => {
  return (
    <div className="mt-12 rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8E5DF] pb-5">
        <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
          {BATCH_01_INFO.name} Schedule
        </h2>
        <p className="font-sans text-xs text-[#6B6A66]">
          Closes {BATCH_01_INFO.closes} · Est. Arrival {BATCH_01_INFO.estArrival}
        </p>
      </div>

      <ol className="mt-6 space-y-6">
        {BATCH_MILESTONES.map((step, index) => {
          const Icon = MILESTONE_ICONS[step.id] ?? ShoppingBag;
          const isActive = step.status === "active";
          const isLast = index === BATCH_MILESTONES.length - 1;

          return (
            <li key={step.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                    isActive
                      ? "border-[#3D6B4F] bg-[#3D6B4F] text-[#FAF9F6]"
                      : "border-[#E8E5DF] bg-[#FAF9F6] text-[#6B6A66]"
                  }`}
                >
                  <Icon className="h-4 w-4 stroke-[1.75]" />
                </div>
                {!isLast && (
                  <span className="mt-2 h-full w-px bg-[#E8E5DF]" />
                )}
              </div>

              <div className={isLast ? "pb-0" : "pb-2"}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#1C1C1C]">
                    {step.title}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-medium ${
                      isActive
                        ? "bg-[#3D6B4F]/10 text-[#3D6B4F]"
                        : "bg-[#EFECE6] text-[#4A4A48]"
                    }`}
                  >
                    {step.date}
                  </span>
                </div>
                <p className="mt-1 font-sans text-sm leading-relaxed text-[#6B6A66]">
                  {step.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};