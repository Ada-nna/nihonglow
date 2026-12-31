import Link from "next/link";
import { Mail, MessageCircle, Clock, ArrowRight, Sparkles } from "lucide-react";

const WHATSAPP_NUMBER = "2348000000000";
const WHATSAPP_DISPLAY = "+234 800 000 0000";
const CONTACT_EMAIL = "cynnieokafor@gmail.com";

const ContactPage = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Dewferry, I have a question about Batch #01.",
  )}`;

  return (
    <section className="w-full bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FFFFFF] px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-[#4A4A48]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3D6B4F]" />
            Contact Dewferry
          </div>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Questions before you order?
          </h1>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B6A66] sm:text-base">
            Reach out for Batch #01 order updates, sourcing questions, or
            delivery timelines. WhatsApp is the fastest way to get a reply.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1C1C1C]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#EFECE6] text-[#1C1C1C]">
              <MessageCircle className="h-5 w-5 stroke-[1.75]" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1C1C1C]">
              WhatsApp
            </h2>
            <p className="mt-1 font-sans text-sm text-[#6B6A66]">
              Fastest for stock checks, quotes, and payment confirmation.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#1C1C1C] underline-offset-4 group-hover:underline">
              {WHATSAPP_DISPLAY}
              <ArrowRight className="h-4 w-4" />
            </p>
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group rounded-3xl border border-[#E8E5DF] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1C1C1C]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E5DF] bg-[#EFECE6] text-[#1C1C1C]">
              <Mail className="h-5 w-5 stroke-[1.75]" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1C1C1C]">
              Email
            </h2>
            <p className="mt-1 font-sans text-sm text-[#6B6A66]">
              Best for order receipts, partnerships, or detailed inquiries.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#1C1C1C] underline-offset-4 group-hover:underline">
              {CONTACT_EMAIL}
              <ArrowRight className="h-4 w-4" />
            </p>
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 rounded-3xl border border-[#E8E5DF] bg-[#EFECE6]/60 p-6 sm:grid-cols-2 sm:p-8">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1C1C1C] stroke-[1.75]" />
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#1C1C1C]">
                Response Window
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#6B6A66]">
                We usually reply within a few hours on WhatsApp and within 24
                hours by email.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#3D6B4F] stroke-[1.75]" />
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#1C1C1C]">
                Looking for a specific product?
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#6B6A66]">
                Skip the back-and-forth and send a screenshot or link directly.
              </p>
              <Link
                href="/request"
                className="mt-2 inline-flex items-center gap-1 font-sans text-xs font-medium text-[#1C1C1C] underline underline-offset-4 hover:text-[#4A4A48]"
              >
                Request a Product
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
