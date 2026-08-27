const REVIEWS = [
  { quote: "Best denim I've bought in years.", name: "Aarav" },
  { quote: "Every piece feels unique.", name: "Riya" },
  { quote: "Perfect fit and insane quality.", name: "Karan" },
];

export default function Testimonials() {
  return (
    <section className="border-t border-line px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <h2 className="mb-8 font-display text-3xl font-extrabold tracking-tight sm:mb-12 sm:text-5xl">
        WHAT THEY&apos;RE WEARING
      </h2>
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {REVIEWS.map((r) => (
          <figure
            key={r.name}
            className="w-[80vw] shrink-0 border border-line bg-paper-dim p-6 sm:w-[45vw] lg:w-auto"
          >
            <blockquote className="font-display text-xl font-bold leading-snug sm:text-2xl">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 font-mono-label text-xs tracking-[0.12em] text-grey">
              — {r.name.toUpperCase()}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
