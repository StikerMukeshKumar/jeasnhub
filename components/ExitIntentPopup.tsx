"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { useIsDesktop } from "@/hooks/useMediaQuery";

const STORAGE_KEY = "jh-exit-shown";

export default function ExitIntentPopup() {
  const isDesktop = useIsDesktop();
  const [visible, setVisible] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const show = () => {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(true);
    };

    if (isDesktop) {
      const onMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0) show();
      };
      document.addEventListener("mouseleave", onMouseLeave);
      return () => document.removeEventListener("mouseleave", onMouseLeave);
    } else {
      const onScroll = () => {
        const scrollPercent = (window.scrollY + window.innerHeight) / document.body.scrollHeight;
        if (scrollPercent > 0.85) show();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, [isDesktop]);

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(panelRef.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
    } else {
      document.body.style.overflow = "";
    }
  }, [visible]);

  const close = () => setVisible(false);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center px-4">
      <div ref={backdropRef} onClick={close} className="absolute inset-0 bg-ink/60" />
      <div ref={panelRef} className="relative z-10 w-full max-w-sm border border-line bg-paper p-8 text-center">
        <button onClick={close} className="focus-ring absolute right-3 top-3 p-1" aria-label="Close">
          <X size={16} />
        </button>
        <p className="font-display text-2xl font-extrabold tracking-tight">WAIT — BEFORE YOU GO</p>
        <p className="mt-2 font-body text-sm text-ink-soft">Take 10% off your first Jeans Hub order.</p>
        <button
          onClick={close}
          className="focus-ring mt-5 w-full bg-ink py-3 font-mono-label text-xs tracking-[0.12em] text-paper"
        >
          CLAIM 10% OFF
        </button>
      </div>
    </div>
  );
}
