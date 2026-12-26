"use client";

import React from "react";
import { Category } from "@/types/product";

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

export const CategoryFilter = ({
  categories,
  activeCategory,
  onSelect,
}: CategoryFilterProps) => {
  return (
    <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar:none [&::-webkit-scrollbar]:hidden">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`shrink-0 rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors sm:text-sm ${
              isActive
                ? "border-[#1C1C1C] bg-[#1C1C1C] text-[#FAF9F6]"
                : "border-[#E8E5DF] bg-transparent text-[#4A4A48] hover:border-[#1C1C1C]/40 hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
