"use client";

import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: CartItem[];
  onRemoveItem?: (id: string) => void;
}

export function CartDrawer({
  open,
  onOpenChange,
  items = [],
  onRemoveItem,
}: CartDrawerProps) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Open shopping bag"
            className="relative rounded-full p-2 text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
            {itemCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#1C1C1C] font-sans text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                {itemCount}
              </span>
            )}
          </button>
        }
      />

      <SheetContent
        side="right"
        className="flex w-full max-w-sm flex-col border-l border-[#E8E5DF] bg-[#FAF9F6] p-6"
      >
        <SheetHeader className="border-b border-[#E8E5DF] pb-4 text-left">
          <SheetTitle className="font-serif text-2xl font-semibold text-[#1C1C1C]">
            Your Bag ({itemCount})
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
                onClick={() => onOpenChange(false)}
                className="mt-4 rounded-lg border border-[#1C1C1C] px-4 py-2 font-sans text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
              >
                Shop Pre-Orders
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E5DF]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <p className="font-sans text-sm font-medium text-[#1C1C1C]">
                      {item.name}
                    </p>
                    <p className="font-sans text-xs text-[#6B6A66]">
                      {item.brand} · Qty {item.quantity}
                    </p>
                    <p className="mt-1 font-sans text-sm font-medium text-[#1C1C1C] tabular-nums">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                  {onRemoveItem && (
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded p-1 text-[#6B6A66] transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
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
                ₦{subtotal.toLocaleString()}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => onOpenChange(false)}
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