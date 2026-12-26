export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How do I know the products are 100% authentic?",
    answer:
      "Every item is purchased directly from trusted retail stores in Japan after each batch closes, never from third-party resellers or unverified marketplaces. We keep purchase records for every batch.",
  },
  {
    question: "When does Batch #01 close and arrive in Nigeria?",
    answer:
      "Pre-orders for Batch #01 close on January 10. All orders are consolidated and air-shipped together, with estimated arrival in Lagos around January 25. We'll send status updates by email and on your Track Order page.",
  },
  {
    question: "When do I pay, and what if an item is out of stock?",
    answer:
      "For items in our curated Batch #01 lineup, payment is collected at checkout to lock in your order. For custom requests, we send a quote first before you pay. If any item sells out or can't be sourced in Japan, you receive a full refund for that item.",
  },
  {
    question: "Do you deliver outside Lagos?",
    answer:
      "Yes. Once the batch lands in Lagos, we dispatch nationwide across Nigeria with tracking. Local dispatch fees are calculated based on your delivery state and confirmed before dispatch.",
  },
  {
    question: "How do custom product requests work?",
    answer:
      "If you don't see a Japanese skincare product in our lineup, submit its name or a link on the Request a Product page. We'll check availability, send you a total quote in Naira, and add it to the current batch once confirmed.",
  },
];
