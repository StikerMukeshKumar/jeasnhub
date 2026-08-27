import Image from "next/image";

const LOOKS = [
  { num: "01", title: "THE BAGGY EDIT", seed: "look-01" },
  { num: "02", title: "90s DENIM", seed: "look-02" },
  { num: "03", title: "AFTER DARK", seed: "look-03" },
];

export default function Lookbook() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
      <h2 className="mb-8 font-display text-3xl font-extrabold tracking-tight sm:mb-12 sm:text-5xl">LOOKBOOK</h2>
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-3 lg:gap-5">
        {LOOKS.map((look, i) => (
          <div
            key={look.num}
            className={`group relative aspect-[4/5] overflow-hidden bg-denim-900 ${
              i === 1 ? "lg:mt-10" : ""
            }`}
          >
            <Image
              src={`https://picsum.photos/seed/${look.seed}/900/1100`}
              alt={look.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 text-paper">
              <p className="font-mono-label text-xs tracking-[0.14em] text-paper/70">LOOK {look.num}</p>
              <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{look.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
