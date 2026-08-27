"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, discountOf } from "@/lib/products";
import { formatINR } from "@/lib/utils";

export default function NewDrop() {
  const drop = products.filter((p) => p.newDrop).slice(0, 8);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / drop.length;
    setActive(Math.min(drop.length - 1, Math.round(el.scrollLeft / cardWidth)));
  };

  return (
    <section className="bg-ink px-4 py-16 text-paper sm:px-6 sm:py-24 lg:px-10">
      <div className="mb-8 flex items-end justify-between sm:mb-10">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">NEW DROP</h2>
        <span className="font-mono-label text-xs text-paper/60">
          {String(active + 1).padStart(2, "0")} / {String(drop.length).padStart(2, "0")}
        </span>
      </div>

      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible"
      >
        {drop.map((p) => {
          const discount = discountOf(p);
          return (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="group relative w-[70vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-denim-700">
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 70vw, 25vw"
                />
                {discount > 0 && (
                  <span className="absolute left-2 top-2 bg-stitch px-2 py-1 font-mono-label text-[10px] text-paper">
                    -{discount}%
                  </span>
                )}
              </div>
              <div className="mt-3">
                <p className="font-display text-sm font-bold sm:text-base">{p.name}</p>
                <p className="font-mono-label text-xs text-paper/70">{formatINR(p.price)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
