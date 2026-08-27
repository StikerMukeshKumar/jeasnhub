"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useUI } from "@/context/UIContext";

const LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Jeans", href: "/shop?category=Jeans" },
  { label: "Jackets", href: "/shop?category=Jackets" },
  { label: "Streetwear", href: "/shop?category=Streetwear" },
  { label: "About", href: "/#brand-story" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();
  const { items } = useWishlist();
  const { openSearch, openMobileMenu } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    gsap.to(navRef.current, {
      paddingTop: scrolled ? 10 : 20,
      paddingBottom: scrolled ? 10 : 20,
      backgroundColor: scrolled ? "rgba(242,239,230,0.92)" : "rgba(242,239,230,0)",
      backdropFilter: scrolled ? "blur(10px)" : "blur(0px)",
      borderBottomColor: scrolled ? "rgba(22,20,15,0.1)" : "rgba(22,20,15,0)",
      duration: 0.4,
      ease: "power2.out",
    });
  }, [scrolled]);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { yPercent: -100 },
      { yPercent: 0, duration: 0.7, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-40 w-full border-b border-transparent px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between">
        <button
          onClick={openMobileMenu}
          className="focus-ring flex items-center justify-center rounded-full p-1 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>

        <Link href="/" className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
          JEANS HUB
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="font-mono-label text-[11px] tracking-[0.14em] text-ink-soft transition-colors hover:text-stitch"
            >
              {l.label.toUpperCase()}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={openSearch}
            className="focus-ring rounded-full p-1"
            aria-label="Search"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link href="/wishlist" className="focus-ring relative hidden rounded-full p-1 sm:block" aria-label="Wishlist">
            <Heart size={20} strokeWidth={1.5} />
            {items.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-stitch text-[9px] text-paper">
                {items.length}
              </span>
            )}
          </Link>
          <button onClick={openCart} className="focus-ring relative rounded-full p-1" aria-label="Cart">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-stitch text-[9px] text-paper">
                {count}
              </span>
            )}
          </button>
          <Link href="/wishlist" className="focus-ring hidden rounded-full p-1 lg:block" aria-label="Account">
            <User size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
