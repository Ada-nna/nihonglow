"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Product } from "@/types/product";
import { formatNgn } from "@/data/products";

interface ShelfProductItemProps {
  product: Product;
  isAdded: boolean;
  onAdd: (product: Product) => void;
}

export const ShelfProductItem = ({
  product,
  isAdded,
  onAdd,
}: ShelfProductItemProps) => {
  return (
    <article className="group flex flex-col items-center text-center">
      {/* Standing bottle well — no heavy card box */}
      <div className="relative flex h-52 w-full items-end justify-center px-3 pb-1 sm:h-60">
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          width={240}
          height={240}
          className="max-h-full w-auto object-contain drop-shadow-[0_14px_16px_rgba(28,28,28,0.14)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        />
      </div>

      {/* Centered editorial caption */}
      <div className="mt-3 flex flex-col items-center">
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B6A66]">
          {product.brand}
        </span>
        <h2 className="mt-1 font-serif text-lg font-medium leading-snug text-[#1C1C1C]">
          {product.name}
        </h2>
        <p className="mt-0.5 font-sans text-sm font-medium text-[#4A4A48]">
          {formatNgn(product.priceNgn)}
        </p>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors ${
            isAdded
              ? "border-[#3D6B4F] bg-[#3D6B4F] text-[#FAF9F6]"
              : "border-[#D8D3C9] bg-[#FAF9F6] text-[#1C1C1C] hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            "Pre-Order"
          )}
        </button>
      </div>
    </article>
  );
};
