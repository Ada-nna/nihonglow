"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { DIRECT_LINKS, SHOP_CATEGORIES } from "@/data/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const isLinkActive = (pathname: string, href: string) => {
  const baseHref = href.split("?")[0];
  if (baseHref === "/") return pathname === "/";
  return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
};

interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MobileNavDrawer = ({
  open,
  onOpenChange,
}: MobileNavDrawerProps) => {
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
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
            Dewferry
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-6 flex flex-1 flex-col gap-6 overflow-y-auto font-sans">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[#6B6A66]">
              Shop Pre-Orders
            </p>
            <ul className="space-y-2">
              {SHOP_CATEGORIES.map((item) => {
                const active = isLinkActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-[#EFECE6] font-semibold text-[#1C1C1C]"
                          : "font-medium text-[#4A4A48] hover:bg-[#EFECE6]/60 hover:text-[#1C1C1C]"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-[#E8E5DF] pt-5">
            <ul className="space-y-2">
              {DIRECT_LINKS.map((link) => {
                const active = isLinkActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => onOpenChange(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-[#EFECE6] font-semibold text-[#1C1C1C]"
                          : "font-medium text-[#4A4A48] hover:bg-[#EFECE6]/60 hover:text-[#1C1C1C]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        <div className="mt-auto rounded-lg bg-[#EFECE6] px-3 py-2.5 font-sans text-xs text-[#1C1C1C]">
          <strong>Batch #01 Open:</strong> Closes Jan 10 · Est. Lagos Arrival
          Jan 25
        </div>
      </SheetContent>
    </Sheet>
  );
};
