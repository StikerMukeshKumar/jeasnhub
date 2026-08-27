"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.9 });
    tl.fromTo(imgRef.current, { scale: 1.15 }, { scale: 1, duration: 1.6, ease: "power3.out" });
    tl.fromTo(
      lineRefs.current,
      { yPercent: 110 },
      { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "power4.out" },
      "-=1.3"
    );
    tl.fromTo(descRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.5");
    tl.fromTo(
      ctaRef.current?.children ?? [],
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
      "-=0.4"
    );

    const onScroll = () => {
      const y = window.scrollY;
      gsap.to(imgRef.current, { yPercent: Math.min(y * 0.06, 40), duration: 0.2, overwrite: true });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headline = ["DENIM,", "REDEFINED."];

  return (
    <section className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-denim-900 text-paper">
      <div ref={imgRef} className="absolute inset-0 -z-0">
        <Image
          src="https://picsum.photos/seed/jh-hero/1600/2000"
          alt="Model wearing raw indigo denim jacket against an urban backdrop"
          fill
          priority
          className="object-cover object-center opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-denim-900 via-denim-900/40 to-denim-900/10" />
      </div>

      <div className="relative z-10 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
        <h1 className="font-display max-w-4xl text-[16vw] leading-[0.92] font-black tracking-tight sm:text-[9vw] lg:text-[7vw]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span ref={(el) => { lineRefs.current[i] = el; }} className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p ref={descRef} className="mt-5 max-w-md font-body text-sm text-paper/80 sm:text-base">
          Curated denim and timeless streetwear for those who wear their own story.
        </p>
        <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/shop"
            className="focus-ring bg-paper px-6 py-3.5 font-mono-label text-[11px] tracking-[0.14em] text-ink transition-transform hover:-translate-y-0.5"
          >
            SHOP COLLECTION
          </Link>
          <Link
            href="/shop?filter=new"
            className="focus-ring border border-paper/50 px-6 py-3.5 font-mono-label text-[11px] tracking-[0.14em] text-paper transition-colors hover:border-paper"
          >
            EXPLORE NEW DROPS
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 right-4 z-10 flex flex-col items-center gap-2 text-paper/70 sm:right-6 lg:right-10">
        <span className="font-mono-label text-[10px] tracking-[0.14em] [writing-mode:vertical-rl]">SCROLL</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
