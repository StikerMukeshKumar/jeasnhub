"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { Product, discountOf } from "@/lib/products";
import { formatINR, cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useUI } from "@/context/UIContext";

export default function ProductCard({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openQuickView } = useUI();
  const discount = discountOf(product);
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group relative flex flex-col">
      <Link href={`/products/${product.slug}`} className="focus-ring relative block aspect-[3/4] overflow-hidden bg-denim-300/30">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Image
          src={product.images[1]}
          alt=""
          aria-hidden="true"
          fill
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          sizes="(max-width: 768px) 50vw, 25vw"
        />

        {discount > 0 && (
          <span className="absolute left-2 top-2 bg-stitch px-2 py-1 font-mono-label text-[10px] tracking-wide text-paper">
            -{discount}%
          </span>
        )}
        {product.newArrival && discount === 0 && (
          <span className="absolute left-2 top-2 bg-denim-900 px-2 py-1 font-mono-label text-[10px] tracking-wide text-paper">
            NEW
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="focus-ring absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 opacity-100 transition-transform active:scale-90 lg:opacity-0 lg:group-hover:opacity-100"
        >
          <Heart
            size={15}
            className={cn("transition-colors", wishlisted ? "fill-stitch text-stitch" : "text-ink")}
          />
        </button>

        <button
          onClick={(e) => {
            e.preventDefault();
            openQuickView(product);
          }}
          className="focus-ring absolute inset-x-2 bottom-2 flex translate-y-0 items-center justify-center gap-2 bg-ink py-2.5 font-mono-label text-[10px] tracking-[0.12em] text-paper opacity-100 transition-all duration-300 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Plus size={13} /> QUICK ADD
        </button>
      </Link>

      <Link href={`/products/${product.slug}`} className="focus-ring mt-3 flex flex-col gap-0.5">
        <span className="font-mono-label text-[10px] uppercase tracking-wide text-grey">{product.brand}</span>
        <span className="font-display text-sm font-bold leading-tight sm:text-base">{product.name}</span>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-mono-label text-sm">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="font-mono-label text-xs text-grey line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
