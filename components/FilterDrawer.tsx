"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { categories, allSizes, allColors, allFits, allBrands } from "@/lib/products";
import { cn } from "@/lib/utils";

export type Filters = {
  categories: string[];
  sizes: string[];
  colors: string[];
  fits: string[];
  brands: string[];
  maxPrice: number;
  onSaleOnly: boolean;
};

export const emptyFilters: Filters = {
  categories: [],
  sizes: [],
  colors: [],
  fits: [],
  brands: [],
  maxPrice: 4000,
  onSaleOnly: false,
};

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-5">
      <p className="font-mono-label text-xs tracking-[0.12em] text-grey">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "focus-ring border px-3 py-1.5 font-body text-xs transition-colors",
        active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
      )}
    >
      {children}
    </button>
  );
}

export default function FilterDrawer({
  open,
  onClose,
  filters,
  setFilters,
}: {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
}) {
  const [draft, setDraft] = useState<Filters>(filters);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setDraft(filters);
      document.body.style.overflow = "hidden";
      gsap.fromTo(panelRef.current, { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "power4.out" });
    } else {
      document.body.style.overflow = "";
    }
  }, [open, filters]);

  const toggle = (key: "categories" | "sizes" | "colors" | "fits" | "brands", value: string) => {
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(value) ? d[key].filter((v) => v !== value) : [...d[key], value],
    }));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center lg:items-stretch lg:justify-end">
      <div onClick={onClose} className="absolute inset-0 bg-ink/50" />
      <div
        ref={panelRef}
        className="relative z-10 flex max-h-[88svh] w-full flex-col rounded-t-2xl bg-paper lg:h-full lg:max-h-none lg:w-[380px] lg:rounded-none"
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-line lg:hidden" />
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <span className="font-display text-lg font-extrabold tracking-tight">FILTERS</span>
          <button onClick={onClose} className="focus-ring p-1" aria-label="Close filters">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          <Group title="CATEGORY">
            {categories.map((c) => (
              <Chip key={c} active={draft.categories.includes(c)} onClick={() => toggle("categories", c)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group title="SIZE">
            {allSizes.map((s) => (
              <Chip key={s} active={draft.sizes.includes(s)} onClick={() => toggle("sizes", s)}>
                {s}
              </Chip>
            ))}
          </Group>
          <Group title="PRICE">
            <div className="w-full px-1">
              <input
                type="range"
                min={800}
                max={4000}
                step={100}
                value={draft.maxPrice}
                onChange={(e) => setDraft((d) => ({ ...d, maxPrice: Number(e.target.value) }))}
                className="w-full accent-stitch"
              />
              <p className="mt-1 font-mono-label text-xs text-grey">Up to ₹{draft.maxPrice.toLocaleString("en-IN")}</p>
            </div>
          </Group>
          <Group title="BRAND">
            {allBrands.map((b) => (
              <Chip key={b} active={draft.brands.includes(b)} onClick={() => toggle("brands", b)}>
                {b}
              </Chip>
            ))}
          </Group>
          <Group title="FIT">
            {allFits.map((f) => (
              <Chip key={f} active={draft.fits.includes(f)} onClick={() => toggle("fits", f)}>
                {f}
              </Chip>
            ))}
          </Group>
          <Group title="COLOR">
            {allColors.map((c) => (
              <Chip key={c} active={draft.colors.includes(c)} onClick={() => toggle("colors", c)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group title="AVAILABILITY">
            <Chip active={draft.onSaleOnly} onClick={() => setDraft((d) => ({ ...d, onSaleOnly: !d.onSaleOnly }))}>
              On Sale Only
            </Chip>
          </Group>
        </div>

        <div className="flex gap-3 border-t border-line px-5 py-4">
          <button
            onClick={() => setDraft(emptyFilters)}
            className="focus-ring flex-1 border border-ink py-3 font-mono-label text-xs tracking-[0.1em]"
          >
            CLEAR
          </button>
          <button
            onClick={() => {
              setFilters(draft);
              onClose();
            }}
            className="focus-ring flex-1 bg-ink py-3 font-mono-label text-xs tracking-[0.1em] text-paper"
          >
            APPLY FILTERS
          </button>
        </div>
      </div>
    </div>
  );
}
