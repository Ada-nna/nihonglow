"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotalNgn,
    openCart,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();

  const handleOpenChange = (open: boolean) => {
    if (open) {
      openCart();
    } else {
      closeCart();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full max-w-sm flex-col border-l border-[#E8E5DF] bg-[#FAF9F6] p-6"
      >
        <SheetHeader className="border-b border-[#E8E5DF] pb-4 text-left">
          <SheetTitle className="font-serif text-2xl font-semibold text-[#1C1C1C]">
            Your Bag ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {/* Batch Notice */}
        <div className="mt-4 rounded-lg bg-[#EFECE6] px-3 py-2 font-sans text-xs text-[#1C1C1C]">
          Ships in <strong>Batch #01</strong> · Est. Lagos Arrival:{" "}
          <strong>Jan 25</strong>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-8 w-8 text-[#9A9892] stroke-[1.5]" />
              <p className="font-sans text-sm font-medium text-[#1C1C1C]">
                Your bag is empty
              </p>
              <p className="mt-1 font-sans text-xs text-[#6B6A66]">
                Add authentic Japanese skincare from Batch #01.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-4 rounded-lg border border-[#1C1C1C] px-4 py-2 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
              >
                Shop Pre-Orders
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E5DF]">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="flex-1">
                    <p className="font-sans text-sm font-medium text-[#1C1C1C]">
                      {product.name}
                    </p>
                    <p className="font-sans text-xs text-[#6B6A66]">
                      {product.brand}
                    </p>
                    <p className="mt-1 font-sans text-sm font-medium text-[#1C1C1C] tabular-nums">
                      ₦{(product.priceNgn * quantity).toLocaleString()}
                    </p>

                    {/* Quantity Controls */}
                    <div className="mt-2 inline-flex items-center rounded-md border border-[#E8E5DF] bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="p-1 text-[#6B6A66] transition-colors hover:text-[#1C1C1C]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2.5 font-sans text-xs font-medium text-[#1C1C1C] tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="p-1 text-[#6B6A66] transition-colors hover:text-[#1C1C1C]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="rounded p-1 text-[#6B6A66] transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#E8E5DF] pt-4">
            <div className="mb-3 flex items-center justify-between font-sans">
              <span className="text-sm text-[#6B6A66]">Subtotal</span>
              <span className="text-base font-semibold text-[#1C1C1C] tabular-nums">
                ₦{subtotalNgn.toLocaleString()}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full rounded-lg bg-[#1C1C1C] py-3 text-center font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
