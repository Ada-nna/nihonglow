import React from "react";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "You pre-order",
    detail: "Before the batch closes",
  },
  {
    step: "02",
    title: "We buy in Japan",
    detail: "From retail shops, with receipts",
  },
  {
    step: "03",
    title: "It flies to Lagos",
    detail: "One shipment for the batch",
  },
  {
    step: "04",
    title: "It reaches you",
    detail: "With tracking",
  },
];

export const OrderJourneySection = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]/80 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-2 border-b border-[#DEDAD2] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#3D6B4F]">
                Timeline
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1C1C]">
                The journey of your order
              </h2>
            </div>
            <p className="font-sans text-sm text-[#6B6A66]">
              We buy after a batch closes, then send everything together.
            </p>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-5"
              >
                <span className="font-sans text-xs font-semibold tracking-[0.18em] text-[#3D6B4F]">
                  {item.step}
                </span>
                <div className="mt-6">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-[#6B6A66]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
