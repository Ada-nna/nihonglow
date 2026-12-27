import React from "react";
import { AboutHero } from "@/app/components/about/AboutHero";
import { FounderSection } from "@/app/components/about/FounderSection";
import { OrderJourneySection } from "@/app/components/about/OrderJourneySection";
import { PromisesSection } from "@/app/components/about/PromisesSection";
import { AboutCtaBanner } from "@/app/components/about/AboutCtaBanner";

const AboutPage = () => {
  return (
    <>
      <AboutHero />
      <FounderSection />
      <OrderJourneySection />
      <PromisesSection />
      <AboutCtaBanner />
    </>
  );
};

export default AboutPage;
