"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNgn } from "@/data/products";
import type { Product } from "@/types/product";

function getMaxStock(product: Product): number {
  if (product.inStock === false) return 0;
  if (typeof product.stockQty === "number")
    return Math.max(0, product.stockQty);
  return Number.POSITIVE_INFINITY;

  
}

export const CartDrawer = () => {
  const {
    items,
    isOpen,
    totalItems,
    subtotalNgn,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Batch #01 Pre-Order Bag"
    >
      <button
        type="button"
        aria-label="Close bag"
        onClick={closeCart}
        className="fixed inset-0 bg-[#1C1C1C]/40 backdrop-blur-[2px] transition-opacity"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E8E5DF] bg-[#FAF9F6] text-[#1C1C1C] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8E5DF] px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-2xl font-semibold tracking-tight">
                Pre-Order Bag
              </h2>
              <span className="rounded-full bg-[#EFECE6] px-2.5 py-0.5 font-sans text-xs font-medium text-[#4A4A48]">
                {totalItems}
              </span>
            </div>
            <p className="mt-0.5 font-sans text-xs text-[#6B6A66]">
              Batch #01 · Closes Jan 10 · Est. Arrival Jan 25
            </p>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close pre-order bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#FFFFFF] text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#EFECE6] text-[#4A4A48]">
                <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold">
                Your batch bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs font-sans text-sm text-[#6B6A66]">
                Add items from Batch #01 to lock in your pre-order, or request a
                custom Japanese product for a quote.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeCart}
                  className="rounded-full bg-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
                >
                  Browse Batch #01
                </button>
                <Link
                  href="/request"
                  onClick={closeCart}
                  className="rounded-full border border-[#1C1C1C] px-5 py-2.5 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
                >
                  Request a Product
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E5DF]">
              {items.map(({ product, quantity }) => {
                const maxQty = getMaxStock(product);
                const atMax = Number.isFinite(maxQty) && quantity >= maxQty;
                const atMin = quantity <= 1;

                return (
                  <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E8E5DF] bg-[#EFECE6]">
                      <Image
                        src={product.image}
                        alt={`${product.brand} ${product.name}`}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-sans text-[10px] font-medium uppercase tracking-wider text-[#6B6A66]">
                            {product.brand} · {product.size}
                          </p>
                          <h3 className="font-serif text-base font-semibold leading-snug text-[#1C1C1C]">
                            {product.name}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="rounded-full p-1 text-[#8E8D88] transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#E8E5DF] bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            disabled={atMin}
                            className="flex h-7 w-7 items-center justify-center rounded-l-full text-[#1C1C1C] hover:bg-[#EFECE6]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-7 text-center font-sans text-xs font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label="Increase quantity"
                            disabled={atMax}
                            className="flex h-7 w-7 items-center justify-center rounded-r-full text-[#1C1C1C] hover:bg-[#EFECE6] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-sans text-sm font-semibold text-[#1C1C1C]">
                          {formatNgn(product.priceNgn * quantity)}
                        </span>
                      </div>

                      {Number.isFinite(maxQty) && atMax && (
                        <p className="mt-1.5 font-sans text-[11px] text-[#6B6A66]">
                          Max {maxQty} available in Batch #01
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E8E5DF] bg-[#EFECE6]/70 px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="font-sans text-sm text-[#4A4A48]">
                Subtotal (Batch #01)
              </span>
              <span className="font-serif text-xl font-semibold text-[#1C1C1C]">
                {formatNgn(subtotalNgn)}
              </span>
            </div>
            <p className="mt-1 font-sans text-[11px] text-[#6B6A66]">
              Nationwide dispatch fee confirmed prior to local delivery. Full
              refund if an item cannot be sourced.
            </p>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-6 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              Proceed to Pre-Order Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
};
