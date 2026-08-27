"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const WORDS = "DENIM • STREETWEAR • VINTAGE • CULTURE • JEANS HUB • ";

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const width = el.scrollWidth / 2;
    const tween = gsap.to(el, {
      x: -width,
      duration: 22,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div className="overflow-hidden border-y border-line bg-paper-dim py-5">
      <div ref={trackRef} className="marquee-track">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-display px-2 text-3xl font-extrabold tracking-tight text-ink/90 sm:text-5xl"
          >
            {WORDS.repeat(4)}
          </span>
        ))}
      </div>
    </div>
  );
}
