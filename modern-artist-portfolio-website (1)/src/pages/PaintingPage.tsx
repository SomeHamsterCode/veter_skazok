import { paintings, pad } from "../data/paintings";
import { PaintingFrame } from "../components/PaintingFrame";
import { PaintingCard } from "../components/PaintingCard";
import { Reveal } from "../components/Reveal";
import { ARTIST_NAME } from "../components/Navbar";

export function PaintingPage({ id }: { id: number }) {
  const painting = paintings.find((p) => p.id === id);

  if (!painting) {
    return (
      <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-display text-5xl">Painting not found</h1>
        <a href="#/catalog" className="rounded-full bg-violet-600 px-7 py-3 text-white">
          Back to catalog
        </a>
      </div>
    );
  }

  const idx = paintings.findIndex((p) => p.id === id);
  const prev = paintings[(idx - 1 + paintings.length) % paintings.length];
  const next = paintings[(idx + 1) % paintings.length];
  const related = [1, 2, 3, 4].map((n) => paintings[(idx + n * 3) % paintings.length]);

  const details: [string, string][] = [
    ["Year", String(painting.year)],
    ["Medium", painting.medium],
    ["Size", painting.size],
    ["Signed", "Front, bottom right"],
    ["Certificate", "Included"],
  ];

  const mail = `mailto:hello@elenamarlowe.art?subject=${encodeURIComponent(
    `Inquiry: ${painting.title} (№ ${pad(painting.id)})`,
  )}`;

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 sm:pt-32">
      <a
        href="#/catalog"
        className="group animate-rise inline-flex items-center gap-2 text-sm font-medium text-violet-600"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1.5">←</span>
        Back to catalog
      </a>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="animate-rise lg:sticky lg:top-28 lg:self-start" style={{ animationDelay: "100ms" }}>
          <div className="rounded-3xl bg-white p-3 shadow-2xl shadow-violet-500/20 ring-1 ring-violet-100 sm:p-4">
            <div className="overflow-hidden rounded-2xl">
              <PaintingFrame painting={painting} large />
            </div>
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: "250ms" }}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-500">
            № {pad(painting.id)} · {ARTIST_NAME}
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-tight sm:text-6xl">
            {painting.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="text-gradient font-display text-4xl font-semibold">
              ${painting.price.toLocaleString("en-US")}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                painting.available ? "bg-violet-100 text-violet-700" : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {painting.available ? "Available" : "Sold"}
            </span>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-violet-950/70">{painting.description}</p>

          <dl className="mt-8 divide-y divide-violet-100 rounded-2xl border border-violet-100 bg-white/70 backdrop-blur-md">
            {details.map(([k, v]) => (
              <div key={k} className="flex justify-between px-5 py-3.5 text-sm">
                <dt className="text-violet-950/50">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            {painting.available ? (
              <a
                href={mail}
                className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-violet-500/40"
              >
                Inquire about this painting
              </a>
            ) : (
              <a
                href="#/contacts"
                className="rounded-full bg-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all hover:-translate-y-0.5"
              >
                Request a similar piece
              </a>
            )}
            <a
              href="#/delivery"
              className="rounded-full border border-violet-200 bg-white/70 px-8 py-3.5 text-sm font-semibold text-violet-700 transition-all duration-300 hover:border-violet-400 hover:bg-white"
            >
              Delivery info
            </a>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-violet-100 pt-6 text-sm font-medium">
            <a href={`#/painting/${prev.id}`} className="group text-violet-600">
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">←</span>{" "}
              {prev.title}
            </a>
            <a href={`#/painting/${next.id}`} className="group text-violet-600">
              {next.title}{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>
        </div>
      </div>

      <section className="mt-28">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-medium">You may also like</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
          {related.map((p, i) => (
            <PaintingCard key={p.id} painting={p} delay={i * 90} />
          ))}
        </div>
      </section>
    </div>
  );
}
