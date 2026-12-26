"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ArrowRight } from "lucide-react";
import { Category, Product } from "@/types/product";
import { CATEGORIES, FEATURED_PRODUCTS } from "@/data/products";
import { CategoryFilter } from "./CategoryFilter";
import { ProductCard } from "./ProductCard";
import { CustomSourcingBanner } from "./CustomSourcingBanner";

interface FeaturedProductsProps {
  onAddToCart?: (product: Product) => void;
}

const FeaturedProducts = ({ onAddToCart }: FeaturedProductsProps) => {
  const { addItem, openCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleProducts =
    activeCategory === "All"
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeCategory);

  const handleAdd = (product: Product) => {
    addItem(product);
    onAddToCart?.(product);
    setAddedId(product.id);
    // openCart(); // Remove if you prefer staying on the grid and opening via Navbar bag
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  return (
    <section
      id="featured-batch"
      className="w-full border-b border-[#E8E5DF] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#4A4A48]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D6B4F]" />
              Batch #01 Lineup · Closes Jan 10
            </div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Curated for Batch #01
            </h2>
            <p className="mt-2 max-w-lg font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
              Everyday Japanese staples selected for warm, humid climates. All
              prices reflect final pre-order totals before local dispatch.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1.5 font-sans text-sm font-medium text-[#1C1C1C] underline-offset-4 transition-colors hover:text-[#6B6A66] hover:underline"
          >
            View all products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <CategoryFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAdded={addedId === product.id}
              onAdd={handleAdd}
            />
          ))}
        </div>

        {/* Custom Sourcing Callout */}
        <CustomSourcingBanner />
      </div>
    </section>
  );
};

export default FeaturedProducts;
