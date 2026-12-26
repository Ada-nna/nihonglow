"use client";

import * as React from "react";
import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag } from "lucide-react";
import { AccountMenu } from "./AccountMenu";
import { SearchModal } from "./SearchModal";

interface NavbarActionsProps {
  onOpenSearch: () => void;
  searchOpen: boolean;
  onSearchOpenChange: (open: boolean) => void;
  searchQuery: string;
  cartOpen?: boolean;
  onCartClick?: () => void;
  onCartOpenChange?: (open: boolean) => void;
}

export const NavbarActions = ({
  onOpenSearch,
  searchOpen,
  onSearchOpenChange,
  searchQuery,
  onCartClick,
}: NavbarActionsProps) => {
  const { totalItems, openCart } = useCart();

  const handleOpenBag = () => {
    onCartClick?.();
    openCart();
  };

  return (
    <div className="flex items-center gap-1.5 text-[#1C1C1C] sm:gap-3">
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Search products"
        className="rounded-full p-2 transition-colors hover:bg-[#EFECE6]"
      >
        <Search className="h-5 w-5 stroke-[1.75]" />
      </button>

      <AccountMenu />

      <button
        type="button"
        onClick={handleOpenBag}
        aria-label="Open shopping bag"
        className="relative rounded-full p-2 text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
      >
        <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
        {totalItems > 0 && (
          <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#1C1C1C] font-sans text-[10px] font-medium text-[#FAF9F6] tabular-nums">
            {totalItems}
          </span>
        )}
      </button>

      <SearchModal
        open={searchOpen}
        onOpenChange={onSearchOpenChange}
        initialQuery={searchQuery}
      />
    </div>
  );
};
