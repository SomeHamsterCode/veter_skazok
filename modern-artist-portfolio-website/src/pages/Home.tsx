import hero from "../assets/hero.jpg";
import { paintings } from "../data/paintings";
import { PaintingCard } from "../components/PaintingCard";
import { Reveal } from "../components/Reveal";
import { ARTIST_NAME } from "../components/Navbar";

const info = [
  {
    title: "Original works",
    text: "Every painting is one of a kind, hand-painted in my studio and signed on the front with a certificate of authenticity.",
    icon: "M12 3l2.5 5.5L20 9.3l-4 4 1 5.7-5-2.8L7 19l1-5.7-4-4 5.5-.8z",
  },
  {
    title: "Commissions",
    text: "Dreaming of something for your own wall? I paint custom pieces in any size and palette — just write me.",
    icon: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z",
  },
  {
    title: "Worldwide delivery",
    text: "Paintings travel in protective custom crates, fully insured and tracked from my door to yours.",
    icon: "M3 12a9 9 0 1018 0 9 9 0 00-18 0zM3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18",
  },
];

export function Home() {
  const featured = paintings.slice(0, 8);

  const scrollDown = () =>
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[100svh] min-h-[600px] items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt=""
          className="animate-kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/55 via-violet-900/25 to-violet-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(46,16,101,0.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#faf7ff] to-transparent" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="animate-rise text-xs font-medium uppercase tracking-[0.5em] text-violet-100 sm:text-sm">
            Contemporary painter
          </p>
          <h1
            className="animate-rise mt-6 font-display text-6xl font-medium leading-[0.95] drop-shadow-[0_4px_30px_rgba(0,0,0,0.35)] sm:text-8xl lg:text-9xl"
            style={{ animationDelay: "150ms" }}
          >
            {ARTIST_NAME.split(" ")[0]}
            <br />
            <span className="italic text-violet-100">{ARTIST_NAME.split(" ")[1]}</span>
          </h1>
          <div
            className="animate-rise mt-10 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "350ms" }}
          >
            <a
              href="#/catalog"
              className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-violet-700 shadow-xl shadow-violet-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-2xl"
            >
              View paintings
            </a>
            <a
              href="#/about"
              className="rounded-full border border-white/60 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25"
            >
              About the artist
            </a>
          </div>
        </div>

        <button
          onClick={scrollDown}
          aria-label="Scroll down"
          className="animate-rise absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-violet-900/80"
          style={{ animationDelay: "700ms" }}
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.35em]">Swipe down</span>
          <span className="animate-bob flex h-11 w-7 items-start justify-center rounded-full border-2 border-violet-700/60 pt-2">
            <span className="h-2 w-1 rounded-full bg-violet-700" />
          </span>
        </button>
      </section>

      {/* INTRO */}
      <section id="discover" className="relative z-10 mx-auto max-w-6xl scroll-mt-4 px-6 py-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-500">
            Welcome to the studio
          </p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-6xl">
            Paintings that bring <span className="text-gradient italic">light</span> and calm into
            your space
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-violet-950/65">
            I paint soft, luminous worlds in layers of violet, lilac and white. Here you can browse
            the full collection, learn how the works are made and how they reach you — wherever you
            live.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {info.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="group h-full rounded-3xl border border-violet-100 bg-white/70 p-8 shadow-lg shadow-violet-900/5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-violet-300 hover:shadow-2xl hover:shadow-violet-500/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={c.icon} />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-violet-950/65">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-10 mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-8 text-center text-white shadow-2xl shadow-violet-500/30 sm:grid-cols-4 sm:p-12">
            {[
              ["40+", "Paintings"],
              ["12", "Years painting"],
              ["25", "Countries shipped"],
              ["100%", "Hand-made"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-5xl font-medium">{n}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.25em] text-violet-100">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FEATURED */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-500">
              Selected works
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Latest paintings</h2>
          </div>
          <a
            href="#/catalog"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-violet-600"
          >
            Full catalog
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
          {featured.map((p, i) => (
            <PaintingCard key={p.id} painting={p} delay={(i % 4) * 90} />
          ))}
        </div>
      </section>
    </>
  );
}
