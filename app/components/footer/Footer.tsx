import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/footer";
import { BatchNewsletter } from "./BatchNewsletter";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#E8E5DF] bg-[#EFECE6] text-[#1C1C1C]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-tight text-[#1C1C1C]"
            >
              Nihonglow
            </Link>

            <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#5C5B57]">
              Authentic Japanese skincare curated in small batches, sourced in
              Japan, and dispatched nationwide across Nigeria.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8D3C9] bg-[#FAF9F6] px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#4A4A48]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3D6B4F]" />
              Batch #01 Open · Closes Jan 10
            </div>

            <BatchNewsletter />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => {
                    const isExternal =
                      link.href.startsWith("http") ||
                      link.href.startsWith("mailto:");

                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target={
                              link.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              link.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="group inline-flex items-center gap-1 font-sans text-sm text-[#5C5B57] transition-colors hover:text-[#1C1C1C]"
                          >
                            {link.label}
                            {link.href.startsWith("http") && (
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                            )}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="font-sans text-sm text-[#5C5B57] transition-colors hover:text-[#1C1C1C]"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-t border-[#DFDBD2] pt-8 sm:mt-20 sm:pt-10">
          <p
            aria-hidden="true"
            className="select-none text-center font-serif text-[clamp(3.25rem,13vw,10.5rem)] font-medium leading-none tracking-[-0.03em] text-[#1C1C1C]/[0.07]"
          >
            NIHONGLOW
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[#DFDBD2] pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-xs text-[#6B6A66]">
            © {currentYear} Nihonglow. Sourced in Japan, delivered across
            Nigeria.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-xs text-[#6B6A66] transition-colors hover:text-[#1C1C1C]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
