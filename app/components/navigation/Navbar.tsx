"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { SearchModal } from "./SearchModal";
import { CartDrawer } from "./CartDrawer";
import { AccountMenu } from "./AccountMenu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const SHOP_CATEGORIES = [
  {
    title: "All Pre-Orders",
    href: "/products",
    description: "Browse the full Batch #01 curated Japanese skincare lineup.",
  },
  {
    title: "Sunscreens",
    href: "/products?category=sunscreen",
    description: "Lightweight, zero white-cast SPF for hot & humid weather.",
  },
  {
    title: "Dark Spots & Brightening",
    href: "/products?category=brightening",
    description: "Vitamin C essences and serums for hyperpigmentation.",
  },
  {
    title: "Hydrating Lotions",
    href: "/products?category=toners",
    description: "Gentle Japanese toners and barrier-repair staples.",
  },
];

const DIRECT_LINKS = [
  { label: "Request a Product", href: "/request" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Track Order", href: "/track" },
  { label: "About Us", href: "/about" },
];

interface NavbarProps {
  cartCount?: number;
  onSearchClick?: () => void;
  onCartClick?: () => void;
}

const Navbar = ({ cartCount = 0, onSearchClick, onCartClick }: NavbarProps) => {
  const [searchOpen, setSearchOpen] = React.useState<boolean>(false);
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [cartOpen, setCartOpen] = React.useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState<boolean>(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DEDAD2] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <button
                  type="button"
                  aria-label="Open menu"
                  className="rounded-full p-1.5 text-[#1C1C1C] transition-colors hover:bg-[#EFECE6] lg:hidden"
                >
                  <Menu className="h-5 w-5 stroke-[1.75]" />
                </button>
              }
            />

            <SheetContent
              side="left"
              className="flex w-75 flex-col border-r border-[#E8E5DF] bg-[#FAF9F6] p-6"
            >
              <SheetHeader className="border-b border-[#E8E5DF] pb-4 text-left">
                <SheetTitle className="font-serif text-2xl font-semibold tracking-tight text-[#1C1C1C]">
                  Nihonglow
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-1 flex-col gap-6 overflow-y-auto font-sans">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
                    Shop Pre-Orders
                  </p>
                  <ul className="space-y-3">
                    {SHOP_CATEGORIES.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-sm font-medium text-[#1C1C1C] transition-colors hover:text-[#6B6A66]"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#E8E5DF] pt-5">
                  <ul className="space-y-4">
                    {DIRECT_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-sm font-medium text-[#1C1C1C] transition-colors hover:text-[#6B6A66]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              <div className="mt-auto rounded-lg bg-[#EFECE6] px-3 py-2.5 text-xs font-sans text-[#1C1C1C]">
                <strong>Batch #01 Open:</strong> Closes Jan 10 · Est. Lagos
                Arrival Jan 25
              </div>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1C1C] sm:text-2xl"
          >
            Nihonglow
          </Link>
        </div>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent font-sans text-sm font-medium text-[#4A4A48] hover:bg-[#EFECE6] hover:text-[#1C1C1C] data-[state=open]:bg-[#EFECE6]">
                Shop Pre-Orders
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-105 gap-2 bg-[#FFFFFF] p-4 md:grid-cols-2">
                  {SHOP_CATEGORIES.map((item) => (
                    <li key={item.href}>
                      <NavigationMenuLink
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[#FAF9F6] focus:bg-[#FAF9F6]"
                        render={
                          <Link href={item.href}>
                            <div className="font-sans text-sm font-medium text-[#1C1C1C]">
                              {item.title}
                            </div>
                            <p className="line-clamp-2 font-sans text-xs leading-snug text-[#6B6A66]">
                              {item.description}
                            </p>
                          </Link>
                        }
                      />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {DIRECT_LINKS.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} bg-transparent font-sans text-sm font-medium text-[#4A4A48] hover:bg-[#EFECE6] hover:text-[#1C1C1C]`}
                  render={<Link href={link.href}>{link.label}</Link>}
                />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1.5 text-[#1C1C1C] sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="rounded-full p-2 transition-colors hover:bg-[#EFECE6]"
          >
            <Search className="h-5 w-5 stroke-[1.75]" />
          </button>

          <AccountMenu />

          <CartDrawer open={cartOpen} onOpenChange={setCartOpen} items={[]} />

          <SearchModal
            open={searchOpen}
            onOpenChange={setSearchOpen}
            initialQuery={searchQuery}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
