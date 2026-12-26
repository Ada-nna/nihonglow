"use client";

import * as React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { DesktopNavMenu } from "./DesktopNavMenu";
import { NavbarActions } from "./NavbarActions";

interface NavbarProps {
  cartCount?: number;
  onSearchClick?: () => void;
  onCartClick?: () => void;
}

const Navbar = ({ onSearchClick, onCartClick }: NavbarProps) => {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery] = React.useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const { isOpen, openCart, closeCart } = useCart();

  const handleOpenSearch = () => {
    onSearchClick?.();
    setSearchOpen(true);
  };

  const handleCartOpenChange = (open: boolean) => {
    if (open) {
      onCartClick?.();
      openCart();
    } else {
      closeCart();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DEDAD2] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileNavDrawer
            open={mobileMenuOpen}
            onOpenChange={setMobileMenuOpen}
          />

          <Link
            href="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1C1C] sm:text-2xl"
          >
            Nihonglow
          </Link>
        </div>

        <DesktopNavMenu />

        <NavbarActions
          onOpenSearch={handleOpenSearch}
          searchOpen={searchOpen}
          onSearchOpenChange={setSearchOpen}
          searchQuery={searchQuery}
          cartOpen={isOpen}
          onCartClick={onCartClick}
          onCartOpenChange={handleCartOpenChange}
        />
      </div>
    </header>
  );
};

export default Navbar;
