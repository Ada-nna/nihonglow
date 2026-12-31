"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DIRECT_LINKS, SHOP_CATEGORIES } from "@/data/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const isLinkActive = (pathname: string, href: string) => {
  const baseHref = href.split("?")[0];
  if (baseHref === "/") return pathname === "/";
  return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
};

export const DesktopNavMenu = () => {
  const pathname = usePathname();
  const isShopActive =
    pathname === "/products" ||
    pathname.startsWith("/products/") ||
    SHOP_CATEGORIES.some((item) => isLinkActive(pathname, item.href));

  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={`font-sans text-sm transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C] data-[state=open]:bg-[#EFECE6] ${
              isShopActive
                ? "bg-[#EFECE6] font-semibold text-[#1C1C1C]"
                : "bg-transparent font-medium text-[#4A4A48]"
            }`}
          >
            Shop Pre-Orders
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-105 gap-2 bg-[#FFFFFF] p-4 md:grid-cols-2">
              {SHOP_CATEGORIES.map((item) => {
                const active = isLinkActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <NavigationMenuLink
                      className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[#FAF9F6] focus:bg-[#FAF9F6] ${
                        active ? "bg-[#FAF9F6] ring-1 ring-[#E8E5DF]" : ""
                      }`}
                      render={
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                        >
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
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {DIRECT_LINKS.map((link) => {
          const active = isLinkActive(pathname, link.href);
          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()} font-sans text-sm transition-colors hover:bg-[#EFECE6] hover:text-[#1C1C1C] ${
                  active
                    ? "bg-[#EFECE6] font-semibold text-[#1C1C1C]"
                    : "bg-transparent font-medium text-[#4A4A48]"
                }`}
                render={
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                }
              />
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
