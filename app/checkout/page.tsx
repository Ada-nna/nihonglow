import React from "react";
import { CheckoutView } from "@/app/components/cart/checkout/CheckoutView";

const CheckoutPage = () => {
  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#3D6B4F]">
            Batch #01 Pre-Order
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Checkout
          </h1>
        </div>

        <CheckoutView />
      </div>
    </section>
  );
};

export default CheckoutPage;
