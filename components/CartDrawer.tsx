"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/utils";
import { useIsDesktop } from "@/hooks/useMediaQuery";

export default function CartDrawer() {
  const { lines, isOpen, closeCart, removeFromCart, updateQuantity, subtotal } = useCart();
  const isDesktop = useIsDesktop();
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      if (isDesktop) {
        gsap.fromTo(panelRef.current, { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: "power4.out" });
      } else {
        gsap.fromTo(panelRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "power4.out" });
      }
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, isDesktop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-end justify-end lg:items-stretch">
      <div ref={backdropRef} onClick={closeCart} className="absolute inset-0 bg-ink/50" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 flex max-h-[90svh] w-full flex-col rounded-t-2xl bg-paper lg:h-full lg:max-h-none lg:w-[420px] lg:rounded-none"
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-line lg:hidden" />
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="font-display text-lg font-extrabold tracking-tight">YOUR BAG ({lines.length})</span>
          <button onClick={closeCart} className="focus-ring rounded-full p-1" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <p className="font-body text-sm text-grey">Your bag is empty.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="focus-ring border border-ink px-5 py-2.5 font-mono-label text-xs tracking-[0.1em]"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.map((l) => (
                <div key={l.key} className="flex gap-3 border-b border-line py-4 first:pt-0">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-denim-300/30">
                    <Image src={l.product.images[0]} alt={l.product.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-body text-sm font-medium leading-tight">{l.product.name}</p>
                      <p className="font-mono-label text-xs text-grey">Size {l.size}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          onClick={() => updateQuantity(l.key, l.quantity - 1)}
                          className="focus-ring p-1.5"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center font-mono-label text-xs">{l.quantity}</span>
                        <button
                          onClick={() => updateQuantity(l.key, l.quantity + 1)}
                          className="focus-ring p-1.5"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-mono-label text-sm">{formatINR(l.product.price * l.quantity)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(l.key)}
                    className="focus-ring self-start p-1 text-grey hover:text-stitch"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-line px-5 py-5">
              <div className="mb-4 flex items-center justify-between font-mono-label text-sm">
                <span className="text-grey">SUBTOTAL</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="focus-ring block w-full bg-ink py-3.5 text-center font-mono-label text-xs tracking-[0.12em] text-paper"
              >
                CHECKOUT
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
