import React from "react";

export const AboutHero = () => {
  return (
    <section className="w-full border-b border-[#E8E5DF] bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#3D6B4F]">
          Our Story
        </p>

        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1C1C] sm:text-6xl">
          From a shop shelf in Japan to yours in Nigeria.
        </h1>

        <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-[#6B6A66] sm:text-lg">
          Buying Japanese skincare from Nigeria can mean guessing whether it is
          real and what it should cost. Nihonglow is a simpler way: choose,
          pre-order, and we buy it in Japan for you.
        </p>
      </div>
    </section>
  );
};
