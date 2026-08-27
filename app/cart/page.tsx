"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/utils";
import { products } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default function CartPage() {
  const { lines, removeFromCart, updateQuantity, subtotal } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 149;
  const discount = applied === "JEANSHUB10" ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + shipping;

  const recommended = products.filter((p) => !lines.some((l) => l.product.id === p.id)).slice(0, 4);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "JEANSHUB10") setApplied("JEANSHUB10");
  };

  return (
    <div className="px-4 pb-20 pt-8 sm:px-6 lg:px-10">
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">YOUR CART</h1>

      {lines.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-4 py-16 text-center">
          <ShoppingBag size={32} className="text-grey" />
          <p className="font-display text-xl font-bold">Your cart is empty.</p>
          <Link href="/shop" className="focus-ring border border-ink px-6 py-3 font-mono-label text-xs tracking-[0.1em]">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {lines.map((l) => (
              <div key={l.key} className="flex gap-4 border-b border-line py-5 first:pt-0">
                <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-denim-300/30">
                  <Image src={l.product.images[0]} alt={l.product.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/products/${l.product.slug}`} className="focus-ring font-display text-base font-bold">
                        {l.product.name}
                      </Link>
                      <p className="font-mono-label text-xs text-grey">Size {l.size}</p>
                    </div>
                    <span className="font-mono-label text-sm">{formatINR(l.product.price * l.quantity)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-line">
                      <button onClick={() => updateQuantity(l.key, l.quantity - 1)} className="focus-ring p-2" aria-label="Decrease quantity">
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center font-mono-label text-xs">{l.quantity}</span>
                      <button onClick={() => updateQuantity(l.key, l.quantity + 1)} className="focus-ring p-2" aria-label="Increase quantity">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(l.key)}
                      className="focus-ring flex items-center gap-1 font-mono-label text-xs text-grey hover:text-stitch"
                    >
                      <Trash2 size={14} /> REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit border border-line p-6">
            <p className="font-mono-label text-xs tracking-[0.12em] text-grey">COUPON</p>
            <form onSubmit={applyCoupon} className="mt-2 flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Try JEANSHUB10"
                className="focus-ring w-full border border-line px-3 py-2 font-body text-sm outline-none"
              />
              <button type="submit" className="focus-ring border border-ink px-4 font-mono-label text-xs">
                APPLY
              </button>
            </form>
            {applied && <p className="mt-2 font-mono-label text-xs text-stitch">JEANSHUB10 applied — 10% off</p>}

            <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4 font-mono-label text-sm">
              <div className="flex justify-between"><span className="text-grey">SUBTOTAL</span><span>{formatINR(subtotal)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-stitch"><span>DISCOUNT</span><span>-{formatINR(discount)}</span></div>
              )}
              <div className="flex justify-between"><span className="text-grey">SHIPPING</span><span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span></div>
              <div className="flex justify-between border-t border-line pt-2 text-base"><span>TOTAL</span><span>{formatINR(total)}</span></div>
            </div>

            <Link
              href="/checkout"
              className="focus-ring mt-5 block w-full bg-ink py-3.5 text-center font-mono-label text-xs tracking-[0.12em] text-paper"
            >
              PROCEED TO CHECKOUT
            </Link>
          </div>
        </div>
      )}

      {recommended.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-6 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">YOU MIGHT ALSO LIKE</h2>
          <ProductGrid products={recommended} />
        </div>
      )}
    </div>
  );
}
