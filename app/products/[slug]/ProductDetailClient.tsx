"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ChevronLeft, ChevronRight, Truck, RotateCcw } from "lucide-react";
import { Product, discountOf, products } from "@/lib/products";
import { formatINR, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid from "@/components/ProductGrid";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const discount = discountOf(product);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = (goToCart = false) => {
    if (!size) {
      setError(true);
      return;
    }
    addToCart(product, size, qty);
    if (goToCart) window.location.href = "/cart";
  };

  return (
    <div className="px-4 pb-20 pt-6 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-denim-300/30">
            <Image
              src={product.images[activeImage]}
              alt={`${product.name} — image ${activeImage + 1}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((i) => (i === 0 ? product.images.length - 1 : i - 1))}
                  className="focus-ring absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-paper/80 p-2"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setActiveImage((i) => (i === product.images.length - 1 ? 0 : i + 1))}
                  className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-paper/80 p-2"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
                <span className="absolute bottom-3 right-3 bg-ink/70 px-2 py-1 font-mono-label text-[10px] text-paper">
                  {activeImage + 1} / {product.images.length}
                </span>
              </>
            )}
          </div>
          <div className="mt-3 hidden gap-3 sm:flex">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "relative h-20 w-16 shrink-0 overflow-hidden border",
                  activeImage === i ? "border-ink" : "border-line"
                )}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            <span className="font-mono-label text-xs uppercase tracking-wide text-grey">{product.brand}</span>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xl">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="font-mono-label text-base text-grey line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="bg-stitch px-2 py-0.5 font-mono-label text-xs text-paper">-{discount}%</span>
              </>
            )}
          </div>

          <p className="font-mono-label text-xs tracking-wide text-grey">
            {product.condition} · {product.color} · {product.fit}
          </p>
          <p className="font-body text-sm leading-relaxed text-ink-soft">{product.description}</p>

          <div>
            <p className="font-mono-label text-xs tracking-[0.1em] text-grey">
              SIZE {error && !size && <span className="text-stitch">— please select a size</span>}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className={cn(
                    "focus-ring border px-4 py-2.5 font-mono-label text-xs transition-colors",
                    size === s ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="font-mono-label text-xs tracking-[0.1em] text-grey">QTY</p>
            <div className="flex items-center border border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="focus-ring p-2.5" aria-label="Decrease quantity">
                <Minus size={13} />
              </button>
              <span className="w-8 text-center font-mono-label text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="focus-ring p-2.5" aria-label="Increase quantity">
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleAdd(false)}
              className="focus-ring flex-1 bg-ink py-3.5 font-mono-label text-xs tracking-[0.12em] text-paper"
            >
              ADD TO CART
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-pressed={isWishlisted(product.id)}
              aria-label="Toggle wishlist"
              className="focus-ring flex w-14 items-center justify-center border border-ink"
            >
              <Heart size={18} className={cn(isWishlisted(product.id) && "fill-stitch text-stitch")} />
            </button>
          </div>
          <button
            onClick={() => handleAdd(true)}
            className="focus-ring border border-ink py-3.5 font-mono-label text-xs tracking-[0.12em]"
          >
            BUY NOW
          </button>

          <div className="mt-2 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-3">
            {product.measurements.map((m) => (
              <div key={m.label}>
                <p className="font-mono-label text-[10px] tracking-[0.1em] text-grey">{m.label.toUpperCase()}</p>
                <p className="font-body text-sm">{m.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-line pt-5 font-body text-sm text-ink-soft">
            <div className="flex items-start gap-3">
              <Truck size={17} className="mt-0.5 shrink-0" />
              <p>Free shipping on orders over ₹1,999. Dispatched within 2 business days.</p>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw size={17} className="mt-0.5 shrink-0" />
              <p>Easy 7-day returns on unworn pieces with tags attached.</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-6 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">YOU MAY ALSO LIKE</h2>
          <ProductGrid products={related} />
        </div>
      )}

      <Link href="/shop" className="focus-ring mt-10 inline-block font-mono-label text-xs underline underline-offset-4">
        ← BACK TO SHOP
      </Link>
    </div>
  );
}
