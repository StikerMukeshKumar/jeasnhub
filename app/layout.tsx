import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { UIProvider } from "@/context/UIContext";
import SiteChrome from "@/components/SiteChrome";

// Font files are loaded via system font stacks in globals.css (--font-archivo,
// --font-inter, --font-plex-mono) rather than next/font/google, since this
// build environment has no network access to fonts.googleapis.com. Swap in
// next/font/google (Archivo / Inter / IBM Plex Mono) once deployed somewhere
// with font access for pixel-identical typography.

export const metadata: Metadata = {
  title: "Jeans Hub — Premium Denim & Streetwear",
  description:
    "Curated denim and timeless streetwear for those who wear their own story. Premium jeans, jackets, and vintage denim, dropped weekly.",
  openGraph: {
    title: "Jeans Hub — Premium Denim & Streetwear",
    description:
      "Curated denim and timeless streetwear for those who wear their own story.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <WishlistProvider>
            <UIProvider>
              <SiteChrome>{children}</SiteChrome>
            </UIProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
