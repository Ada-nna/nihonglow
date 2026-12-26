"use client";

import React from "react";
import { Product } from "@/types/product";
import { ShelfProductItem } from "./ShelfProductItem";

interface ShelfRowProps {
  products: Product[];
  addedId: string | null;
  onAdd: (product: Product) => void;
}

export const ShelfRow = ({ products, addedId, onAdd }: ShelfRowProps) => {
  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10">
        {products.map((product) => (
          <ShelfProductItem
            key={product.id}
            product={product}
            isAdded={addedId === product.id}
            onAdd={onAdd}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="relative mt-2 h-3 w-full rounded-full bg-linear-to-b from-[#DFDBD2] via-[#EFECE6] to-[#FAF9F6] shadow-[inset_0_2px_4px_rgba(28,28,28,0.08),0_1px_0_rgba(255,255,255,0.8)]"
      />
    </div>
  );
};
