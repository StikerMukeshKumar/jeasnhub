"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader() {
  const alreadyLoaded =
    typeof window !== "undefined" && sessionStorage.getItem("jh-loaded") !== null;
  const [hidden, setHidden] = useState(alreadyLoaded);
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (alreadyLoaded) return;
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("jh-loaded", "1");
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 0.6,
          ease: "power4.inOut",
          onComplete: () => setHidden(true),
        });
      },
    });
    tl.set(barRef.current, { scaleX: 0 });
    tl.fromTo(
      wordRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
    );
    tl.to(barRef.current, { scaleX: 1, duration: 0.75, ease: "power2.inOut" }, "-=0.1");
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink text-paper"
      aria-hidden="true"
    >
      <div ref={wordRef} className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
        JEANS HUB
      </div>
      <div className="mt-6 h-[2px] w-40 overflow-hidden bg-white/15">
        <div ref={barRef} className="h-full w-full origin-left bg-stitch" />
      </div>
    </div>
  );
}
