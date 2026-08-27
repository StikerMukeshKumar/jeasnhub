"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X, Check } from "lucide-react";

const STORAGE_KEY = "jh-promo-dismissed";

export default function PromoPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visible) {
      gsap.fromTo(panelRef.current, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" });
    }
  }, [visible]);

  const close = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubmitted(true);
    localStorage.setItem(STORAGE_KEY, "1");
    setTimeout(close, 1600);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[150] sm:inset-x-auto sm:right-6 sm:bottom-6">
      <div ref={panelRef} className="relative w-full max-w-sm border border-line bg-paper p-6 shadow-xl sm:w-96">
        <button onClick={close} className="focus-ring absolute right-3 top-3 p-1" aria-label="Close popup">
          <X size={16} />
        </button>
        {submitted ? (
          <div className="flex flex-col items-center gap-2 py-4 text-center">
            <Check size={22} className="text-stitch" />
            <p className="font-display text-lg font-bold">Code sent — check your inbox.</p>
          </div>
        ) : (
          <>
            <p className="font-display text-2xl font-extrabold tracking-tight">GET 10% OFF</p>
            <p className="mt-2 font-body text-sm text-ink-soft">
              Join the Jeans Hub community and get 10% off your first order.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="focus-ring border border-line px-3 py-2.5 font-body text-sm outline-none"
              />
              <button type="submit" className="focus-ring bg-ink py-2.5 font-mono-label text-xs tracking-[0.1em] text-paper">
                GET MY CODE
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
