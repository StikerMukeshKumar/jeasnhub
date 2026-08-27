"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubmitted(true);
    requestAnimationFrame(() => {
      gsap.fromTo(successRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
    });
  };

  return (
    <section id="newsletter" className="bg-denim-900 px-4 py-16 text-paper sm:px-6 sm:py-24 lg:px-10">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">JOIN THE HUB</h2>
        <p className="font-body text-sm text-paper/75 sm:text-base">
          Get first access to new drops, limited pieces and exclusive offers.
        </p>

        {submitted ? (
          <div ref={successRef} className="mt-4 flex items-center gap-2 font-mono-label text-sm">
            <Check size={16} className="text-stitch" /> You&apos;re on the list. Watch your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="focus-ring w-full border border-paper/30 bg-transparent px-4 py-3 font-body text-sm text-paper placeholder:text-paper/50"
            />
            <button
              type="submit"
              className="focus-ring shrink-0 bg-paper px-6 py-3 font-mono-label text-xs tracking-[0.12em] text-ink"
            >
              JOIN
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
