"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  LogIn,
  LogOut,
  Package,
  Truck,
  User,
  UserRound,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/lib/supabase";

const ITEM_CLASS = "flex items-center gap-2";
const ICON_CLASS = "h-4 w-4 text-[#6B6A66]";

export function AccountMenu() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  // Keep the menu in step with sign in and sign out
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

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
        className="w-64 border-[#E8E5DF] bg-[#FFFFFF] p-1.5 font-sans"
      >
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium text-[#1C1C1C]">
            {email ? "My Account" : "Welcome to Dewferry"}
          </p>
          <p className="mt-0.5 break-words text-xs text-[#6B6A66]">
            {email ?? "Save your details and see your order history."}
          </p>
        </div>

        <DropdownMenuSeparator className="bg-[#E8E5DF]" />

        {email ? (
          <>
            <DropdownMenuItem
              render={
                <Link href="/account/orders" className={ITEM_CLASS}>
                  <Package className={ICON_CLASS} />
                  <span>My Orders</span>
                </Link>
              }
            />
            <DropdownMenuItem
              render={
                <Link href="/account/requests" className={ITEM_CLASS}>
                  <FileText className={ICON_CLASS} />
                  <span>My Requests &amp; Quotes</span>
                </Link>
              }
            />
            <DropdownMenuItem
              render={
                <Link href="/account" className={ITEM_CLASS}>
                  <UserRound className={ICON_CLASS} />
                  <span>Profile &amp; Sale Alerts</span>
                </Link>
              }
            />
            <DropdownMenuSeparator className="bg-[#E8E5DF]" />
            <DropdownMenuItem onClick={handleSignOut} className={ITEM_CLASS}>
              <LogOut className={ICON_CLASS} />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem
              render={
                <Link
                  href="/auth/login"
                  className={`${ITEM_CLASS} font-medium text-[#1C1C1C]`}
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In / Create Account</span>
                </Link>
              }
            />
            <DropdownMenuItem
              render={
                <Link href="/track" className={ITEM_CLASS}>
                  <Truck className={ICON_CLASS} />
                  <span>Track an Order</span>
                </Link>
              }
            />
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
