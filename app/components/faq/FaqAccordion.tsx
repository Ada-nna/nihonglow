"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaqItem } from "@/data/faqs";

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion = ({ items }: FaqAccordionProps) => {
  return (
    <div className="lg:col-span-7">
      <Accordion
        defaultValue={["item-0"]}
        className="w-full border-y border-[#E8E5DF]"
      >
        {items.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`item-${index}`}
            className="border-[#E8E5DF]"
          >
            <AccordionTrigger className="py-5 text-left font-serif text-lg font-semibold leading-snug text-[#1C1C1C] hover:no-underline sm:py-6 sm:text-xl">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl pb-6 font-sans text-sm leading-relaxed text-[#6B6A66]">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
