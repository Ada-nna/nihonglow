"use client";

import React from "react";
import Hero from "./components/heroSection/Hero";
import HowItWorks from "./components/howItWorks/HowItWorks";
import FeaturedProducts from "./components/featured-products/FeaturedProducts";
import FaqSection from "./components/faq/FaqSection";
import { useCatalog } from "./components/CatalogProvider";
import { BlurBackgroundLoader } from "./components/loading/BlurBackgroundLoader";

const Page = () => {
  const { products, isLoading } = useCatalog();

  if (isLoading && products.length === 0) {
    return <BlurBackgroundLoader label="Loading Batch #01..." />;
  }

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

export default Page;
