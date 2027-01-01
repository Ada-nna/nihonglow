"use client";

import React from "react";
import Hero from "./components/heroSection/Hero";
import HowItWorks from "./components/howItWorks/HowItWorks";
import FeaturedProducts from "./components/featured-products/FeaturedProducts";
import FaqSection from "./components/faq/FaqSection";
import { useCatalog } from "./components/CatalogProvider";
import { BlurBackgroundLoader } from "./components/loading/BlurBackgroundLoader";
import BrandsWeCarry from "./components/brands/BrandsWeCarry";
import { RoutineBundles } from "./components/bundles/RoutineBundles";
import { QuizBanner } from "./quiz/QuizBanner";
import { WaitlistPrompt } from "./components/waitlist/WaitlistPrompt";

export const metadata = { alternates: { canonical: "/" } };

const HomeClient = () => {
  const { products, isLoading } = useCatalog();

  if (isLoading && products.length === 0) {
    return <BlurBackgroundLoader />;
  }

  return (
    <div>
      <WaitlistPrompt />
      <main>
        <Hero />
        <HowItWorks />
        <QuizBanner />
        <BrandsWeCarry />
        <FeaturedProducts />
        {/* <RoutineBundles /> */}
        <FaqSection />
      </main>
    </div>
  );
};

export default HomeClient;
