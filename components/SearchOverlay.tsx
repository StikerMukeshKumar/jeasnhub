"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { X, Search } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { products } from "@/lib/products";
import { formatINR } from "@/lib/utils";

const RECENT = ["baggy jeans", "vintage denim"];
const POPULAR = ["black jeans", "denim jacket", "y2k", "carpenter"];

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(panelRef.current, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
      setTimeout(() => inputRef.current?.focus(), 200);
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeSearch();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.color.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] bg-paper">
      <div ref={panelRef} className="mx-auto flex h-full max-w-3xl flex-col px-4 pt-6 sm:px-6">
        <div className="flex items-center justify-between">
          <span className="font-mono-label text-xs tracking-[0.12em] text-grey">SEARCH</span>
          <button onClick={closeSearch} className="focus-ring rounded-full p-1" aria-label="Close search">
            <X size={22} />
          </button>
        </div>

        <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          WHAT ARE YOU LOOKING FOR?
        </h2>

        <div className="mt-5 flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, categories, colors..."
            className="w-full bg-transparent font-body text-base outline-none placeholder:text-grey"
          />
        </div>

        <div className="mt-8 flex-1 overflow-y-auto pb-10">
          {query.trim() === "" ? (
            <div className="flex flex-col gap-8">
              <div>
                <p className="font-mono-label text-xs tracking-[0.12em] text-grey">RECENT SEARCHES</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {RECENT.map((t) => (
                    <button
                      key={t}
                      onClick={() => setQuery(t)}
                      className="focus-ring border border-line px-3 py-1.5 font-body text-sm hover:border-ink"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono-label text-xs tracking-[0.12em] text-grey">POPULAR SEARCHES</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {POPULAR.map((t) => (
                    <button
                      key={t}
                      onClick={() => setQuery(t)}
                      className="focus-ring border border-line px-3 py-1.5 font-body text-sm hover:border-ink"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="font-body text-sm text-grey">No products found for &ldquo;{query}&rdquo;.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {results.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  onClick={closeSearch}
                  className="focus-ring group flex flex-col gap-2"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-denim-300/30">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="33vw" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium leading-tight">{p.name}</p>
                    <p className="font-mono-label text-xs text-grey">{formatINR(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
