"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  { name: "Denim", seed: "cat-denim" },
  { name: "Jeans", seed: "cat-jeans" },
  { name: "Jackets", seed: "cat-jackets" },
  { name: "Shirts", seed: "cat-shirts" },
  { name: "Streetwear", seed: "cat-street" },
  { name: "Vintage", seed: "cat-vintage" },
  { name: "Accessories", seed: "cat-acc" },
];

export default function CategorySection() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="mb-8 flex items-end justify-between sm:mb-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          SHOP BY <span className="text-denim-500">CATEGORY</span>
        </h2>
        <span className="hidden font-mono-label text-xs text-grey sm:block">01 — 07</span>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
        {CATEGORIES.map((c) => (
          <Link
            key={c.name}
            href={`/shop?category=${c.name === "Denim" ? "Jeans" : c.name}`}
            className="group relative h-[62vw] w-[62vw] shrink-0 overflow-hidden bg-denim-900 sm:h-[45vw] sm:w-[45vw] lg:h-[26vw] lg:w-auto"
          >
            <Image
              src={`https://picsum.photos/seed/${c.seed}/700/900`}
              alt={`${c.name} category`}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-width: 1024px) 60vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent transition-opacity group-hover:from-ink/85" />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <span className="font-display text-lg font-bold text-paper sm:text-xl">{c.name}</span>
              <ArrowUpRight
                size={18}
                className="text-paper opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
