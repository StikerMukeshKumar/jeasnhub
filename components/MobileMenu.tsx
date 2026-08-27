"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { X } from "lucide-react";
import { useUI } from "@/context/UIContext";

const LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Jeans", href: "/shop?category=Jeans" },
  { label: "Jackets", href: "/shop?category=Jackets" },
  { label: "Streetwear", href: "/shop?category=Streetwear" },
  { label: "Sale", href: "/shop?filter=sale" },
  { label: "About", href: "/#brand-story" },
  { label: "Contact", href: "/#newsletter" },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(panelRef.current, { xPercent: 100 });
      gsap.to(panelRef.current, { xPercent: 0, duration: 0.5, ease: "power4.out" });
      gsap.fromTo(
        itemsRef.current?.children ?? [],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, delay: 0.2, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMobileMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      <div
        ref={panelRef}
        className="flex h-full w-full flex-col bg-ink px-6 pt-6 pb-10 text-paper"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-extrabold tracking-tight">JEANS HUB</span>
          <button onClick={closeMobileMenu} className="focus-ring rounded-full p-1" aria-label="Close menu">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <div ref={itemsRef} className="mt-12 flex flex-1 flex-col gap-1 overflow-y-auto">
          {LINKS.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={closeMobileMenu}
              className="focus-ring border-b border-white/10 py-4 font-display text-3xl font-bold tracking-tight"
            >
              <span className="mr-3 font-mono-label text-xs text-white/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              {l.label}
            </Link>
          ))}
        </div>

        <p className="font-mono-label text-[10px] tracking-[0.16em] text-white/40">
          DENIM • STREETWEAR • VINTAGE • CULTURE
        </p>
      </div>
    </div>
  );
}
