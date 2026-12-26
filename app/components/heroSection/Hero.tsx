"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Plane, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden border-b border-[#E8E5DF] bg-[#FAF9F6]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
        <div className="z-10 flex flex-col items-start lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3.5 py-1.5 font-sans text-xs font-medium text-[#4A4A48]">
            <span className="h-2 w-2 rounded-full bg-[#3D6B4F]" />
            <span>SOURCED IN JAPAN</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[#1C1C1C] sm:text-5xl lg:text-6xl">
            Japanese skincare, ordered for you.
          </h1>

          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-[#6B6A66] sm:text-lg">
            No counterfeits, no guesswork. We curate dermatologist-loved
            Japanese essentials; sunscreens, brightening serums, and barrier
            toners, and ship them in scheduled batches straight to Nigeria.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-7 py-3.5 font-sans text-sm font-medium text-[#FAF9F6] transition-opacity hover:opacity-90"
            >
              Shop Batch #01
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/request"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1C1C1C] bg-transparent px-7 py-3.5 font-sans text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#EFECE6]"
            >
              Request a Product
            </Link>
          </div>

          <div className="mt-10 grid w-full grid-cols-1 gap-4 border-t border-[#E8E5DF] pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1C1C1C] stroke-[1.75]" />
              <span className="font-sans text-xs font-medium text-[#4A4A48]">
                100% Authentic JP Stock
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Plane className="h-4 w-4 shrink-0 text-[#1C1C1C] stroke-[1.75]" />
              <span className="font-sans text-xs font-medium text-[#4A4A48]">
                Est. Nigeria Arrival Jan 25
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-[#1C1C1C] stroke-[1.75]" />
              <span className="font-sans text-xs font-medium text-[#4A4A48]">
                Custom Sourcing Available
              </span>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative aspect-4/5 w-full max-w-md overflow-hidden rounded-2xl border border-[#E8E5DF] bg-[#EFECE6] sm:aspect-[1.1] md:aspect-[4/5] lg:max-w-lg">
            <Image
              src="/images/Wedge.png"
              alt="Marble display wedge"
              width={900}
              height={300}
              priority
              className="absolute bottom-0 left-0 h-auto w-full object-cover"
            />

            <div className="pointer-events-none absolute bottom-[28%] left-1/2 z-10 w-[68%] -translate-x-1/2 sm:bottom-[26%] sm:w-[70%]">
              <Image
                src="/images/hero-products.png"
                alt="Curated Japanese skincare bottles: Curél, DHC, SK-II, and Bioré UV"
                width={900}
                height={900}
                priority
                className="h-auto w-full object-contain drop-shadow-[0_18px_24px_rgba(28,28,28,0.18)]"
              />
            </div>

            <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-[#E8E5DF] bg-[#FAF9F6]/90 p-2.5 backdrop-blur-sm sm:bottom-4 sm:left-4 sm:right-auto sm:w-64 sm:p-3">
              <p className="font-sans text-[10px] font-medium uppercase tracking-wider text-[#6B6A66]">
                Featured in Batch #01
              </p>
              <p className="mt-0.5 font-serif text-base font-semibold text-[#1C1C1C]">
                The Humid-Weather Glow Edit
              </p>
              <p className="mt-0.5 font-sans text-[11px] text-[#6B6A66]">
                Curél · DHC · SK-II · Bioré UV SPF 50
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
