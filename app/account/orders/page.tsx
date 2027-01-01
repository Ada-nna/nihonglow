"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { formatNgn } from "@/data/products";

const WHATSAPP_NUMBER = "2348104041508"; // Move to a shared config file when ready

const STEPS = ["Payment", "Sourced", "Shipped", "Ready for delivery"];

// How many steps are complete for each status
const PROGRESS: Record<string, number> = {
  "Awaiting Payment Confirmation": 0,
  "Payment Confirmed": 1,
  "Sourced in Japan": 2,
  "Dispatched to Lagos": 3,
  "Ready for Pickup": 4,
};

interface OrderItem {
  name: string;
  brand?: string;
  size?: string;
  quantity: number;
}

interface MyOrder {
  reference_code: string;
  batch_name: string | null;
  status: string;
  subtotal_ngn: number;
  created_at: string;
  items: OrderItem[] | null;
}

const whatsApp = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export default function MyOrdersPage() {
  // undefined = still checking, null = signed out
  const [email, setEmail] = useState<string | null | undefined>(undefined);
  const [orders, setOrders] = useState<MyOrder[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      setEmail(session?.user.email ?? null);
      if (session && window.location.hash === "") {
        window.history.replaceState(null, "", window.location.pathname);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setEmail(session?.user.email ?? null);
      if (session && window.location.href.endsWith("#")) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    setOrders(null);
    setError(null);

    supabase
      .from("orders")
      .select(
        "reference_code, batch_name, status, subtotal_ngn, created_at, items",
      )
      .order("created_at", { ascending: false })
      .then(({ data, error: loadError }) => {
        if (cancelled) return;
        if (loadError) {
          console.error("My orders error:", loadError.message);
          setError("We couldn't load your orders. Please refresh the page.");
        } else {
          setOrders((data as MyOrder[]) ?? []);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [email]);

  const primaryButton =
    "inline-block rounded-full bg-[#1C1C1C] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90";

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 font-sans">
      <h1 className="font-serif text-4xl font-semibold text-[#1C1C1C]">
        My Orders
      </h1>

      {email === undefined ? (
        <p className="mt-6 text-sm text-[#6B6A66]">Checking your session...</p>
      ) : email === null ? (
        <div className="mt-6">
          <p className="mb-4 text-sm text-[#6B6A66]">
            Sign in to see your orders.
          </p>
          <Link href="/auth/login" className={primaryButton}>
            Sign In
          </Link>
        </div>
      ) : error ? (
        <p role="alert" className="mt-6 text-sm text-[#8F3526]">
          {error}
        </p>
      ) : !orders ? (
        <p className="mt-6 text-sm text-[#6B6A66]">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E8E5DF] bg-white p-6 text-center sm:p-8">
          <p className="mb-4 text-sm text-[#6B6A66]">
            No orders yet for{" "}
            <strong className="font-medium text-[#1C1C1C]">{email}</strong>.
          </p>
          <Link href="/products" className={primaryButton}>
            Shop Batch #01
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {orders.map((order) => {
            const done = PROGRESS[order.status];
            const unpaid = done === 0;
            const helpUrl = whatsApp(
              `Hi Dewferry, I need help with order ${order.reference_code}.`,
            );
            const receiptUrl = whatsApp(
              `Hi Dewferry, here is my payment receipt for order ${order.reference_code}.`,
            );

            return (
              <li
                key={order.reference_code}
                className="rounded-2xl border border-[#E8E5DF] bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#1C1C1C]">
                      {order.reference_code}
                    </p>
                    <p className="text-xs text-[#6B6A66]">
                      {new Date(order.created_at).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                      {order.batch_name ? ` · ${order.batch_name}` : ""}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EFECE6] px-3 py-1 text-[11px] font-medium text-[#1C1C1C]">
                    {order.status}
                  </span>
                </div>

                {/* Hidden for cancelled or refunded orders */}
                {done !== undefined && (
                  <ol className="mt-4 grid grid-cols-4 gap-1.5">
                    {STEPS.map((step, i) => (
                      <li key={step}>
                        <div
                          className={`h-1.5 rounded-full ${
                            i < done ? "bg-[#3D6B4F]" : "bg-[#E8E5DF]"
                          }`}
                        />
                        <p className="mt-1 text-[10px] text-[#6B6A66]">
                          {step}
                          {i < done && <span className="sr-only"> (done)</span>}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}

                <ul className="mt-4 space-y-1 text-sm text-[#4A4A48]">
                  {(order.items ?? []).map((item, i) => (
                    <li key={i}>
                      {item.quantity}× {item.brand ? `${item.brand} ` : ""}
                      {item.name}
                      {item.size ? ` (${item.size})` : ""}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E5DF] pt-4">
                  <p className="text-sm font-semibold text-[#1C1C1C]">
                    {formatNgn(order.subtotal_ngn)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {unpaid && (
                      <a
                        href={receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#1C1C1C] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
                      >
                        Send payment receipt
                      </a>
                    )}
                    <a
                      href={helpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#1C1C1C] px-4 py-2 text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
                    >
                      Need help?
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
