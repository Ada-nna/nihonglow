# Eastglow

A minimalist, trust-forward J-beauty pre-order and custom sourcing storefront built for the Nigerian market. Designed around a **Modern Apothecary** aesthetic, Eastglow emphasizes authenticity, clear payment timing, and transparent batch logistics over unverified retail claims.

## Batch-Based Pre-Order Model

Unlike standard in-stock e-commerce, Eastglow operates on scheduled procurement windows:

1. **Select & Pay (or Request a Quote):** Customers pre-order items from the active batch lineup (with payment at checkout) or submit a custom product request to receive a Naira quote before paying.
2. **Sourced in Japan:** Once the batch window closes, items are procured directly from trusted retailers in Japan. Unsourceable or out-of-stock items are eligible for a full refund.
3. **Consolidated Shipping to Nigeria:** Orders are air-shipped together to Lagos and dispatched across Nigeria with tracking.

## Design System & Tokens

Typography uses **Cormorant Garamond** (`--font-cormorant`) for editorial headings and **Inter** (`--font-inter`) for UI copy and pricing.

| Token / Role           | Value                 | Usage                                        |
| :--------------------- | :-------------------- | :------------------------------------------- |
| Canvas Background      | `#FAF9F6`             | Primary page & section surfaces              |
| Stone Surface / Accent | `#EFECE6`             | Image wells, pills, callouts, and footer     |
| Hairline Border        | `#E8E5DF`             | Section dividers, cards, and accordion rules |
| Primary Ink            | `#1C1C1C`             | Headings, primary buttons, and active states |
| Muted Ink              | `#6B6A66` / `#5C5B57` | Descriptions, metadata, and secondary links  |
| Status Accent          | `#3D6B4F`             | Active batch indicator & added-to-bag state  |

## Project Structure

```text
├── app/
│   ├── layout.tsx                      # Root layout, fonts, SiteHeader, Footer
│   └── page.tsx                        # Landing page composition
├── components/
│   ├── navigation/
│   │   ├── SiteHeader.tsx              # Client wrapper for announcement & navbar
│   │   ├── AnnouncementBar.tsx         # Dismissible batch notice
│   │   └── Navbar.tsx                  # Sticky navigation menu
│   ├── featured-products/
│   │   ├── FeaturedProducts.tsx        # Batch #01 section & filter state
│   │   ├── CategoryFilter.tsx          # Horizontal category pills
│   │   ├── ProductCard.tsx             # Product card & pre-order action
│   │   └── CustomSourcingBanner.tsx    # Custom request callout
│   ├── faq/
│   │   ├── FaqSection.tsx              # Two-column trust & FAQ section
│   │   ├── FaqHeader.tsx               # Section intro & support card
│   │   └── FaqAccordion.tsx            # shadcn/ui Accordion wrapper
│   └── footer/
│       ├── Footer.tsx                  # Multi-column footer & wordmark anchor
│       └── BatchNewsletter.tsx         # Next-batch email alert form
├── data/
│   ├── products.ts                     # Batch #01 lineup & NGN formatter
│   ├── faqs.ts                         # Trust & logistics FAQ entries
│   └── footer.ts                       # Footer navigation & legal links
└── types/
    └── product.ts                      # Category and Product TypeScript types
```
