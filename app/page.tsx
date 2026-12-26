"use client";

import React from "react";
import Hero from "./components/heroSection/Hero";
import HowItWorks from "./components/howItWorks/HowItWorks";
import FeaturedProducts from "./components/featured-products/FeaturedProducts";
import FaqSection from "./components/faq/FaqSection";
const page = () => {
  return (
    <div>
      <main>
        <Hero />
        <HowItWorks />
        <FeaturedProducts />
        <FaqSection />
      </main>
    </div>
  );
};

export default page;
