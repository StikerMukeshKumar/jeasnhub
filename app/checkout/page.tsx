"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR, cn } from "@/lib/utils";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI" },
  { id: "card", label: "Credit / Debit Card" },
  { id: "cod", label: "Cash on Delivery" },
] as const;

export default function CheckoutPage() {
  const { lines, subtotal } = useCart();
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 149;
  const total = subtotal + shipping;
  const [payment, setPayment] = useState<(typeof PAYMENT_METHODS)[number]["id"]>("upi");
  const [placed, setPlaced] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
  };

  if (lines.length === 0 && !placed) {
    return (
      <div className="px-4 py-24 text-center sm:px-6 lg:px-10">
        <p className="font-display text-xl font-bold">Your cart is empty.</p>
        <Link href="/shop" className="focus-ring mt-4 inline-block border border-ink px-6 py-3 font-mono-label text-xs tracking-[0.1em]">
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <CheckCircle2 size={40} className="text-stitch" />
        <h1 className="font-display text-2xl font-extrabold tracking-tight">ORDER CONFIRMED</h1>
        <p className="font-body text-sm text-grey">
          This is a frontend prototype — no real payment was processed. Your mock order total was{" "}
          {formatINR(total)}, paid via {PAYMENT_METHODS.find((m) => m.id === payment)?.label}.
        </p>
        <Link href="/shop" className="focus-ring mt-2 bg-ink px-6 py-3 font-mono-label text-xs tracking-[0.1em] text-paper">
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 pb-24 pt-8 sm:px-6 lg:px-10">
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">CHECKOUT</h1>

      <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <section>
            <p className="font-mono-label text-xs tracking-[0.12em] text-stitch">CUSTOMER INFORMATION</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required placeholder="Full name" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none" />
              <input required type="email" placeholder="Email address" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none" />
              <input required type="tel" placeholder="Phone number" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none sm:col-span-2" />
            </div>
          </section>

          <section>
            <p className="font-mono-label text-xs tracking-[0.12em] text-stitch">SHIPPING ADDRESS</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required placeholder="Address line" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none sm:col-span-2" />
              <input required placeholder="City" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none" />
              <input required placeholder="State" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none" />
              <input required placeholder="Pincode" className="focus-ring border border-line px-4 py-3 font-body text-sm outline-none" />
            </div>
          </section>

          <section>
            <p className="font-mono-label text-xs tracking-[0.12em] text-stitch">DELIVERY METHOD</p>
            <div className="mt-3 flex flex-col gap-2">
              {[
                { label: "Standard Delivery", detail: "4–6 business days", price: shipping === 0 ? "FREE" : formatINR(shipping) },
                { label: "Express Delivery", detail: "1–2 business days", price: "₹249" },
              ].map((d) => (
                <label key={d.label} className="flex cursor-pointer items-center justify-between border border-line px-4 py-3 has-[:checked]:border-ink">
                  <span className="flex items-center gap-3">
                    <input type="radio" name="delivery" defaultChecked={d.label === "Standard Delivery"} className="accent-ink" />
                    <span>
                      <span className="block font-body text-sm">{d.label}</span>
                      <span className="block font-mono-label text-xs text-grey">{d.detail}</span>
                    </span>
                  </span>
                  <span className="font-mono-label text-xs">{d.price}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <p className="font-mono-label text-xs tracking-[0.12em] text-stitch">PAYMENT METHOD</p>
            <div className="mt-3 flex flex-col gap-2">
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 border px-4 py-3",
                    payment === m.id ? "border-ink" : "border-line"
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === m.id}
                    onChange={() => setPayment(m.id)}
                    className="accent-ink"
                  />
                  <span className="font-body text-sm">{m.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="h-fit border border-line p-6">
          <p className="font-mono-label text-xs tracking-[0.12em] text-grey">ORDER SUMMARY</p>
          <div className="mt-4 flex flex-col gap-3">
            {lines.map((l) => (
              <div key={l.key} className="flex items-center gap-3">
                <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-denim-300/30">
                  <Image src={l.product.images[0]} alt={l.product.name} fill className="object-cover" sizes="48px" />
                </div>
                <div className="flex-1">
                  <p className="font-body text-xs leading-tight">{l.product.name}</p>
                  <p className="font-mono-label text-[10px] text-grey">Size {l.size} × {l.quantity}</p>
                </div>
                <span className="font-mono-label text-xs">{formatINR(l.product.price * l.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 font-mono-label text-sm">
            <div className="flex justify-between"><span className="text-grey">SUBTOTAL</span><span>{formatINR(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-grey">SHIPPING</span><span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span></div>
            <div className="flex justify-between border-t border-line pt-2 text-base"><span>TOTAL</span><span>{formatINR(total)}</span></div>
          </div>
          <button type="submit" className="focus-ring mt-5 w-full bg-ink py-3.5 font-mono-label text-xs tracking-[0.12em] text-paper">
            PLACE ORDER
          </button>
          <p className="mt-3 font-mono-label text-[10px] text-grey">Prototype checkout — no real payment is processed.</p>
        </div>
      </form>
    </div>
  );
}
