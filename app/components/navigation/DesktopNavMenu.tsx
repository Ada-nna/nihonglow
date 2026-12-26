"use client";

import * as React from "react";
import Link from "next/link";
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

export const DesktopNavMenu = () => {
  return (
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
  );
};
