import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper px-4 py-12 sm:px-6 lg:px-10">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <span className="font-display text-xl font-extrabold tracking-tight">JEANS HUB</span>
          <p className="mt-3 max-w-[220px] font-body text-xs text-grey">
            Curated denim and timeless streetwear, dropped weekly.
          </p>
          <div className="mt-4 flex gap-3 font-mono-label text-xs tracking-[0.1em] text-grey">
            <a href="#" className="focus-ring hover:text-stitch">IG</a>
            <a href="#" className="focus-ring hover:text-stitch">FB</a>
            <a href="#" className="focus-ring hover:text-stitch">PIN</a>
          </div>
        </div>

        <div>
          <p className="font-mono-label text-xs tracking-[0.12em] text-grey">SHOP</p>
          <ul className="mt-3 flex flex-col gap-2 font-body text-sm">
            {["Jeans", "Jackets", "Shirts", "Streetwear", "New Arrivals"].map((l) => (
              <li key={l}>
                <Link href={`/shop?category=${l}`} className="focus-ring hover:text-stitch">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono-label text-xs tracking-[0.12em] text-grey">INFORMATION</p>
          <ul className="mt-3 flex flex-col gap-2 font-body text-sm">
            {["About", "Contact", "Shipping", "Returns", "Privacy", "Terms"].map((l) => (
              <li key={l}><a href="#" className="focus-ring hover:text-stitch">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono-label text-xs tracking-[0.12em] text-grey">SOCIAL</p>
          <ul className="mt-3 flex flex-col gap-2 font-body text-sm">
            {["Instagram", "Facebook", "Pinterest"].map((l) => (
              <li key={l}><a href="#" className="focus-ring hover:text-stitch">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="stitch-rule mt-10" />
      <p className="mt-6 font-mono-label text-[10px] text-grey">© 2026 Jeans Hub. All rights reserved.</p>
    </footer>
  );
}
