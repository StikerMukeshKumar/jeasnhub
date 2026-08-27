import { Suspense } from "react";
import type { Metadata } from "next";
import ShopClient from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop All — Jeans Hub",
  description: "Browse the full Jeans Hub edit — denim, jackets, streetwear, and vintage.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="px-4 pt-8 sm:px-6 lg:px-10">Loading…</div>}>
      <ShopClient />
    </Suspense>
  );
}
