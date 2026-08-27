"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        textRef.current?.children ?? [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.to(imgRef.current, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="brand-story" ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2">
      <div ref={imgRef} className="relative h-[70vw] sm:h-[50vw] lg:h-[38vw]">
        <Image
          src="https://picsum.photos/seed/jh-story/1200/1200"
          alt="Denim stitching detail close-up"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <div ref={textRef} className="flex flex-col justify-center gap-5 bg-paper-dim px-6 py-14 sm:px-10 lg:px-16">
        <span className="font-mono-label text-xs tracking-[0.14em] text-stitch">OUR STORY</span>
        <h2 className="font-display max-w-md text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
          BUILT FOR THE NEXT GENERATION OF DENIM.
        </h2>
        <p className="max-w-md font-body text-sm text-ink-soft sm:text-base">
          Jeans Hub is a curated destination for denim that feels lived-in, personal, and timeless.
          Every piece is chosen for the story it already carries — and the one you&apos;ll add to it.
        </p>
      </div>
    </section>
  );
}
