"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { products, discountOf } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";
import FilterDrawer, { Filters, emptyFilters } from "@/components/FilterDrawer";

type Sort = "featured" | "newest" | "price-asc" | "price-desc";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    const category = searchParams.get("category");
    const urlFilter = searchParams.get("filter");
    setFilters((f) => ({
      ...f,
      categories: category ? [category] : f.categories,
      onSaleOnly: urlFilter === "sale" ? true : f.onSaleOnly,
    }));
    if (urlFilter === "new") setSort("newest");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      if (filters.colors.length && !filters.colors.includes(p.color)) return false;
      if (filters.fits.length && !filters.fits.includes(p.fit)) return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.onSaleOnly && discountOf(p) === 0) return false;
      return true;
    });

    switch (sort) {
      case "newest":
        list = [...list].sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [filters, sort]);

  const activeCount =
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    filters.fits.length +
    filters.brands.length +
    (filters.onSaleOnly ? 1 : 0);

  return (
    <div className="px-4 pb-20 pt-8 sm:px-6 lg:px-10">
      <div className="mb-6">
        <span className="font-mono-label text-xs tracking-[0.14em] text-stitch">SHOP ALL</span>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">EVERY PIECE</h1>
        <p className="mt-2 font-mono-label text-xs text-grey">{filtered.length} items</p>
      </div>

      <div className="mb-6 flex items-center justify-between border-y border-line py-3">
        <button
          onClick={() => setFilterOpen(true)}
          className="focus-ring flex items-center gap-2 font-mono-label text-xs tracking-[0.1em]"
        >
          <SlidersHorizontal size={14} />
          FILTERS {activeCount > 0 && `(${activeCount})`}
        </button>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="focus-ring bg-transparent font-mono-label text-xs tracking-[0.1em] outline-none"
          aria-label="Sort products"
        >
          <option value="featured">FEATURED</option>
          <option value="newest">NEWEST</option>
          <option value="price-asc">PRICE: LOW TO HIGH</option>
          <option value="price-desc">PRICE: HIGH TO LOW</option>
        </select>
      </div>

      <ProductGrid products={filtered} />

      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
      />
    </div>
  );
}
