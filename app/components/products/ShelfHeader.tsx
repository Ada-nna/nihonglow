"use client";

import React from "react";
import { Search } from "lucide-react";
import { Category } from "@/types/product";
import { CategoryFilter } from "../featured-products/CategoryFilter";

interface ShelfHeaderProps {
  categories: Category[];
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  query: string;
  onQueryChange: (value: string) => void;
  shownCount: number;
  totalCount: number;
}

export const ShelfHeader = ({
  categories,
  activeCategory,
  onSelectCategory,
  query,
  onQueryChange,
  shownCount,
  totalCount,
}: ShelfHeaderProps) => {
  return (
    <div className="mb-12 border-b border-[#E8E5DF] pb-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#3D6B4F]">
            Batch #01 · Closes Jan 10
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1C1C] sm:text-5xl">
            The Apothecary Shelf
          </h1>
          <p className="mt-2 max-w-xl font-sans text-sm text-[#6B6A66]">
            Curated Japanese essentials sourced post-batch in Japan and
            consolidated for air dispatch to Nigeria.
          </p>
        </div>

        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6A66]" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search brand, formula, or concern..."
            className="w-full rounded-full border border-[#E8E5DF] bg-[#FFFFFF] py-2.5 pl-10 pr-4 font-sans text-sm text-[#1C1C1C] placeholder:text-[#8E8D88] focus:border-[#1C1C1C] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={onSelectCategory}
        />
        <span className="font-sans text-xs text-[#6B6A66]">
          {shownCount} of {totalCount} items
        </span>
      </div>
    </div>
  );
};
