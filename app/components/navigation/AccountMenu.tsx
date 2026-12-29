"use client";

import Link from "next/link";
import { User, Package, FileText, LogIn } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AccountMenuProps {
  isSignedIn?: boolean;
  userEmail?: string;
}

export function AccountMenu({
  isSignedIn = false,
  userEmail,
}: AccountMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Account menu"
            className="rounded-full p-2 text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
          >
            <User className="h-5 w-5 stroke-[1.75]" />
          </button>
        }
      />

      <DropdownMenuContent
        align="end"
        className="w-56 border-[#E8E5DF] bg-[#FFFFFF] p-1.5 font-sans"
      >
        <DropdownMenuLabel className="px-2 py-1.5">
          <p className="text-sm font-medium text-[#1C1C1C]">
            {isSignedIn ? "My Account" : "Welcome to Dewferry"}
          </p>
          {isSignedIn && userEmail && (
            <p className="truncate text-xs font-normal text-[#6B6A66]">
              {userEmail}
            </p>
          )}
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-[#E8E5DF]" />

        <DropdownMenuItem
          render={
            <Link href="/account/orders" className="flex items-center gap-2">
              <Package className="h-4 w-4 text-[#6B6A66]" />
              <span>My Orders</span>
            </Link>
          }
        />

        <DropdownMenuItem
          render={
            <Link href="/account/quotes" className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#6B6A66]" />
              <span>Saved Quotes</span>
            </Link>
          }
        />

        <DropdownMenuSeparator className="bg-[#E8E5DF]" />

        {!isSignedIn ? (
          <DropdownMenuItem
            render={
              <Link
                href="/auth/login"
                className="flex items-center gap-2 font-medium text-[#1C1C1C]"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In / Create Account</span>
              </Link>
            }
          />
        ) : (
          <DropdownMenuItem
            render={
              <Link href="/account" className="text-[#4A4A48]">
                Account Settings
              </Link>
            }
          />
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
