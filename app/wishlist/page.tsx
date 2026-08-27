"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid from "@/components/ProductGrid";

export default function WishlistPage() {
  const { items } = useWishlist();

  return (
    <div className="px-4 pb-20 pt-8 sm:px-6 lg:px-10">
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">WISHLIST</h1>
      <p className="mt-2 font-mono-label text-xs text-grey">{items.length} saved pieces</p>

      <div className="mt-8">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <Heart size={32} className="text-grey" />
            <p className="font-display text-xl font-bold">Your wishlist is empty.</p>
            <p className="max-w-xs font-body text-sm text-grey">
              Tap the heart on any piece to save it here for later.
            </p>
            <Link href="/shop" className="focus-ring mt-2 border border-ink px-6 py-3 font-mono-label text-xs tracking-[0.1em]">
              BROWSE THE SHOP
            </Link>
          </div>
        ) : (
          <ProductGrid products={items} />
        )}
      </div>
    </div>
  );
}
