import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

interface FounderSectionProps {
  photoSrc?: `/images/about/about-me.png` | null;
}

export const FounderSection = ({
  photoSrc = "/images/about/about-me.png",
}: FounderSectionProps) => {
  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative flex min-h-85 h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]">
            {photoSrc ? (
              <Image
                src={photoSrc}
                alt="Shopping for Japanese skincare in Japan"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center px-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DEDAD2] bg-[#FAF9F6] text-[#4A4A48]">
                  <Camera className="h-5 w-5 stroke-[1.75]" />
                </div>
                <p className="mt-3 font-sans text-xs font-medium uppercase tracking-wider text-[#4A4A48]">
                  Photo: you, shopping in Japan
                </p>
                <p className="mt-1 font-sans text-[11px] text-[#8E8D88]">
                  Drop your image in{" "}
                  <code className="text-[#1C1C1C]">public/images/about/</code>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-7">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#6B6A66]">
              Who is behind it
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Hi, I&apos;m Cynthia Okafor. I studied chemistry in Nigeria and
              now live in Japan.
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-[#4A4A48] sm:text-base">
              I started Eastglow after friends kept asking me to bring back
              sunscreens and formulas they couldn&apos;t easily source or trust
              back home. Living here means I can walk straight into authorized
              shops, check batch details, and ship only what I&apos;d use on my
              own skin.
            </p>
          </div>

          <p className="mt-8 border-t border-[#E8E5DF] pt-5 font-serif text-lg italic text-[#1C1C1C]">
            &ldquo;I check each request myself, and if I can&apos;t get
            something, I will tell you.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};
