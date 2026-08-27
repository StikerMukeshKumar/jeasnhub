# Jeans Hub — Premium Denim & Streetwear (Frontend Prototype)

A fully client-functional Next.js e-commerce prototype for a fictional denim/streetwear brand, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and GSAP.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

## What's included

- **Home** (`/`) — cinematic hero, rotating announcement bar, category grid, featured "Denim Edit" collection, "New Drop" horizontal section, infinite marquee, brand story, lookbook, testimonials, newsletter
- **Shop** (`/shop`) — full filter drawer (category, size, price, brand, fit, color, sale), sorting, query-param driven (e.g. `/shop?category=Jackets`, `/shop?filter=new`)
- **Product detail** (`/products/[slug]`) — image gallery with counter, size/quantity selectors, add to cart / buy now, wishlist, related products
- **Wishlist** (`/wishlist`), **Cart** (`/cart` + slide-in drawer with coupon code `JEANSHUB10`), **Checkout** (`/checkout`, mock UPI/Card/COD — no real payment)
- Full-screen **search overlay**, **quick view** modal (bottom sheet on mobile), promotional popup (5s delay, dismissal remembered), exit-intent popup (mouse-leave on desktop, scroll-depth on mobile)
- 16 mock products in `lib/products.ts` — edit this file to swap in real inventory and photography

## Notes

- All product images are placeholder photography from picsum.photos — swap in real photography via `lib/products.ts`.
- Fonts currently fall back to system font stacks (`app/globals.css`) because this build environment has no access to Google Fonts. To restore the intended Archivo / Inter / IBM Plex Mono type system, uncomment/re-add `next/font/google` in `app/layout.tsx` once you have a normal internet connection (see the comment left in that file).
- Cart and wishlist state are in-memory only (React context) and reset on page refresh — wire up persistence (localStorage or a backend) before going live.
- This is a frontend prototype: checkout does not process real payments.
