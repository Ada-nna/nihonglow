"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useCatalog } from "../CatalogProvider";

const BrandsWeCarry = () => {
  const { products } = useCatalog();

  const brands = useMemo(() => {
    const unique = new Set<string>();
    for (const product of products) {
      const name = product.brand?.trim();
      if (name) unique.add(name);
    }
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [products]);

  if (brands.length === 0) return null;

  return (
    <section className="w-full border-y border-[#E8E5DF] bg-[#FAF9F6] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#3D6B4F]">
          The brands we carry
        </p>

        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
          Trusted Japanese brands, sourced in Japan
        </h2>

        <p className="mx-auto mt-3 max-w-xl font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
          Authentic formulas picked up directly from authorized shops in Japan
          and carried to you in Nigeria.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {brands.map((brand) => (
            <Link
              key={brand}
              href={`/products?brand=${encodeURIComponent(brand)}`}
              className="rounded-full border border-[#DEDAD2] bg-[#FFFFFF] px-5 py-2.5 font-sans text-sm font-medium text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#1C1C1C] focus:ring-offset-2"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsWeCarry;
