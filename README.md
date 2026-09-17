# NORTH FORK

Storefront for NORTH FORK LLC — a curated East Coast lifestyle shop for home, outdoors, travel, apparel, and gifts.

Built on the existing Next.js ecommerce engine (App Router, React, TypeScript, Tailwind CSS, localStorage cart/wishlist). No backend and no live payments.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- Framer Motion
- Embla Carousel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

## Images

Catalog and homepage photography is downloaded from Unsplash using public image URLs (no client-side API key):

```bash
npm run images:unsplash
```

Optional product-name search (requires `UNSPLASH_ACCESS_KEY` in `.env.local`, never committed):

```bash
npm run images:products
```

## Checkout

This is a demonstration checkout. Coupon code `SAVE10` applies 10% off on the cart page. No real payment is processed.

## Company

NORTH FORK LLC  
3333 Noyac Rd  
Sag Harbor, NY 11963  
upperdeckllc3@gmail.com
