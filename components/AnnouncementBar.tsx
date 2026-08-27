"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const MESSAGES = [
  "FREE SHIPPING ON ORDERS OVER ₹1999",
  "NEW DENIM DROPS EVERY WEEK",
  "LIMITED PIECES — NO RESTOCKS",
  "PREMIUM CURATED DENIM",
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(textRef.current, {
        yPercent: -100,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          setIndex((i) => (i + 1) % MESSAGES.length);
          gsap.fromTo(
            textRef.current,
            { yPercent: 100, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
          );
        },
      });
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-[70] h-8 w-full overflow-hidden bg-denim-900 text-paper">
      <div className="flex h-full items-center justify-center overflow-hidden">
        <span
          ref={textRef}
          className="font-mono-label text-[10px] sm:text-xs tracking-[0.18em] whitespace-nowrap"
        >
          {MESSAGES[index]}
        </span>
      </div>
    </div>
  );
}
