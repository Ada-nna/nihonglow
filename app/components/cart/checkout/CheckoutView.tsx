"use client";

import React, { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CheckoutForm, CheckoutFormData } from "./CheckoutForm";
import { CheckoutSummary } from "./CheckoutSummary";
import { CheckoutSuccess } from "./CheckoutSuccess";
import { toWhatsApp, checkEmail } from "@/lib/validation";

export const CheckoutView = () => {
  const { items, totalItems, subtotalNgn, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    orderRef: string;
    email: string;
    paymentMethod: "transfer" | "paystack";
  } | null>(null);

  const handleSubmitOrder = async (formData: CheckoutFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const referenceCode = `NG-B01-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;

    const { data: { session } } = await supabase.auth.getSession();

    const { error } = await supabase.from("orders").insert({
      reference_code: referenceCode,
      batch_name: "Batch #01",
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      state: formData.state,
      city: formData.city,
      address: formData.address,
      payment_method: formData.paymentMethod,
      notes: formData.notes || null,
      items: items.map(({ product, quantity }) => ({
        id: product.id,
        brand: product.brand,
        name: product.name,
        size: product.size,
        priceNgn: product.priceNgn,
        quantity,
      })),
      subtotal_ngn: subtotalNgn,
      user_id: session?.user.id ?? null,
      status: "Awaiting Payment Confirmation",
    });

    if (error) {
      console.error("Supabase order insert error:", error);
      setSubmitError("Could not place your order right now. Please try again.");
      setIsSubmitting(false);
      return;
    }

    setConfirmation({
      orderRef: referenceCode,
      email: formData.email,
      paymentMethod: formData.paymentMethod,
    });
    clearCart();
    setIsSubmitting(false);
  };

  if (confirmation) {
    return (
      <CheckoutSuccess
        orderRef={confirmation.orderRef}
        email={confirmation.email}
        paymentMethod={confirmation.paymentMethod}
      />
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#EFECE6] text-[#4A4A48]">
          <ShoppingBag className="h-5 w-5 stroke-[1.75]" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#1C1C1C]">
          Your bag is empty
        </h1>
        <p className="mt-2 font-sans text-sm text-[#6B6A66]">
          Add items from Batch #01 before heading to checkout, or request a
          custom Japanese product.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#FAF9F6]"
          >
            Browse Batch #01
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/request"
            className="rounded-full border border-[#1C1C1C] px-6 py-3 font-sans text-sm font-medium text-[#1C1C1C] hover:bg-[#EFECE6]"
          >
            Request a Product
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        {submitError && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-700">
            {submitError}
          </div>
        )}
        <CheckoutForm onSubmitOrder={handleSubmitOrder} />
      </div>

      <div className="lg:col-span-5">
        <CheckoutSummary
          items={items}
          totalItems={totalItems}
          subtotalNgn={subtotalNgn}
        />
      </div>
    </div>
  );
};
