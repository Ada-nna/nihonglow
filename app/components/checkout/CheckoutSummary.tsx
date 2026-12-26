"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CartItem } from "@/context/CartContext";
import { formatNgn } from "@/data/products";

interface CheckoutSummaryProps {
  items: CartItem[];
  totalItems: number;
  subtotalNgn: number;
}

export const CheckoutSummary = ({
  items,
  totalItems,
  subtotalNgn,
}: CheckoutSummaryProps) => {
  return (
    <aside className="rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]/70 p-6 sm:p-7 lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-[#DEDAD2] pb-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
            Order Summary
          </h2>
          <p className="mt-0.5 font-sans text-xs text-[#6B6A66]">
            Batch #01 · {totalItems} {totalItems === 1 ? "item" : "items"}
          </p>
        </div>
        <Link
          href="/products"
          className="font-sans text-xs font-medium text-[#1C1C1C] underline underline-offset-4 hover:text-[#6B6A66]"
        >
          Edit items
        </Link>
      </div>

      <ul className="divide-y divide-[#DEDAD2] py-2">
        {items.map(({ product, quantity }) => (
          <li key={product.id} className="flex items-center gap-3.5 py-4">
            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E8E5DF] bg-[#FAF9F6]">
              <Image
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                fill
                sizes="56px"
                className="object-contain p-1.5"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-[10px] font-medium uppercase tracking-wider text-[#6B6A66]">
                  {product.brand}
                </span>
                <span className="rounded-full bg-[#FAF9F6] px-1.5 py-px font-sans text-[9px] font-semibold text-[#1C1C1C] ring-1 ring-[#DEDAD2]">
                  ×{quantity}
                </span>
              </div>
              <p className="truncate font-serif text-base font-semibold text-[#1C1C1C]">
                {product.name}
              </p>
              <p className="font-sans text-[11px] text-[#6B6A66]">
                {product.size}
              </p>
            </div>

            <span className="font-sans text-sm font-semibold text-[#1C1C1C]">
              {formatNgn(product.priceNgn * quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="space-y-2.5 border-t border-[#DEDAD2] pt-4 font-sans text-sm">
        <div className="flex items-center justify-between text-[#4A4A48]">
          <span>Subtotal</span>
          <span>{formatNgn(subtotalNgn)}</span>
        </div>
        <div className="flex items-center justify-between text-[#4A4A48]">
          <span>Local Delivery</span>
          <span className="text-xs text-[#6B6A66]">
            Confirmed before dispatch
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-[#DEDAD2] pt-3 text-base font-semibold text-[#1C1C1C]">
          <span className="font-serif text-xl">Total Due</span>
          <span>{formatNgn(subtotalNgn)}</span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-3.5 font-sans text-[11px] leading-relaxed text-[#4A4A48]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3D6B4F]" />
        <p>
          Full refund if any item in your Batch #01 pre-order cannot be sourced
          in Japan. Est. Lagos arrival: Jan 25.
        </p>
      </div>
    </aside>
  );
};
