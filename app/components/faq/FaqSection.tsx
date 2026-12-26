import React from "react";
import { FAQS } from "@/data/faqs";
import { FaqHeader } from "./FaqHeader";
import { FaqAccordion } from "./FaqAccordion";

const FaqSection = () => {
  return (
    <section
      id="faq"
      className="w-full border-b border-[#E8E5DF] bg-[#FAF9F6]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
        <FaqHeader />
        <FaqAccordion items={FAQS} />
      </div>
    </section>
  );
};

export default FaqSection;