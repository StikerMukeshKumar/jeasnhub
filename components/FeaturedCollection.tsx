import Link from "next/link";
import { products } from "@/lib/products";
import ProductGrid from "./ProductGrid";

export default function FeaturedCollection() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  return (
    <section className="border-t border-line px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <div className="mb-8 flex items-end justify-between sm:mb-10">
        <div>
          <span className="font-mono-label text-xs tracking-[0.14em] text-stitch">CURATED SELECTS</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">THE DENIM EDIT</h2>
        </div>
        <Link
          href="/shop"
          className="focus-ring hidden font-mono-label text-xs tracking-[0.12em] underline underline-offset-4 sm:block"
        >
          VIEW ALL
        </Link>
      </div>
      <ProductGrid products={featured} />
      <Link
        href="/shop"
        className="focus-ring mt-8 block w-full border border-ink py-3.5 text-center font-mono-label text-xs tracking-[0.12em] sm:hidden"
      >
        VIEW ALL
      </Link>
    </section>
  );
}
