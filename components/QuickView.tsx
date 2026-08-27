"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { X, Minus, Plus } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { useCart } from "@/context/CartContext";
import { discountOf } from "@/lib/products";
import { formatINR, cn } from "@/lib/utils";
import { useIsDesktop } from "@/hooks/useMediaQuery";

export default function QuickView() {
  const { quickViewProduct, closeQuickView } = useUI();
  const { addToCart } = useCart();
  const isDesktop = useIsDesktop();
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      document.body.style.overflow = "hidden";
      setSize(null);
      setQty(1);
      setError(false);
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      if (isDesktop) {
        gsap.fromTo(panelRef.current, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" });
      } else {
        gsap.fromTo(panelRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "power3.out" });
      }
    } else {
      document.body.style.overflow = "";
    }
  }, [quickViewProduct, isDesktop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeQuickView]);

  if (!quickViewProduct) return null;
  const p = quickViewProduct;
  const discount = discountOf(p);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    addToCart(p, size, qty);
    closeQuickView();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center lg:items-center">
      <div
        ref={backdropRef}
        onClick={closeQuickView}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${p.name}`}
        className="relative z-10 flex max-h-[92svh] w-full flex-col overflow-y-auto rounded-t-2xl bg-paper lg:max-h-[85vh] lg:w-[880px] lg:flex-row lg:rounded-none"
      >
        <button
          onClick={closeQuickView}
          className="focus-ring absolute right-3 top-3 z-10 rounded-full bg-paper/90 p-1.5 lg:right-4 lg:top-4"
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line lg:hidden" />

        <div className="relative aspect-[4/3] w-full shrink-0 lg:aspect-auto lg:w-1/2">
          <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 440px" />
        </div>

        <div className="flex flex-col gap-4 p-5 pb-8 sm:p-6 lg:w-1/2 lg:justify-center lg:p-10">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-wide text-grey">{p.brand}</span>
            <h3 className="font-display text-2xl font-extrabold tracking-tight">{p.name}</h3>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-label text-lg">{formatINR(p.price)}</span>
            {p.originalPrice && (
              <>
                <span className="font-mono-label text-sm text-grey line-through">{formatINR(p.originalPrice)}</span>
                <span className="font-mono-label text-xs text-stitch">-{discount}%</span>
              </>
            )}
          </div>

          <p className="font-mono-label text-xs tracking-wide text-grey">{p.condition}</p>
          <p className="font-body text-sm text-ink-soft">{p.description}</p>

          <div>
            <p className="font-mono-label text-xs tracking-[0.1em] text-grey">
              SIZE {error && !size && <span className="text-stitch">— please select a size</span>}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className={cn(
                    "focus-ring border px-3.5 py-2 font-mono-label text-xs transition-colors",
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
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="focus-ring p-2" aria-label="Decrease quantity">
                <Minus size={13} />
              </button>
              <span className="w-8 text-center font-mono-label text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="focus-ring p-2" aria-label="Increase quantity">
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="sticky bottom-0 mt-2 flex flex-col gap-2 bg-paper pt-2">
            <button
              onClick={handleAdd}
              className="focus-ring bg-ink py-3.5 font-mono-label text-xs tracking-[0.12em] text-paper"
            >
              ADD TO CART
            </button>
            <Link
              href={`/products/${p.slug}`}
              onClick={closeQuickView}
              className="focus-ring border border-ink py-3.5 text-center font-mono-label text-xs tracking-[0.12em]"
            >
              VIEW FULL PRODUCT
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
