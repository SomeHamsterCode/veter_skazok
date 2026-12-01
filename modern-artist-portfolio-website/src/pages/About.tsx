import artist from "../assets/artist.jpg";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { ARTIST_NAME } from "../components/Navbar";

const timeline = [
  ["2012", "Graduated from the Academy of Fine Arts and opened a first small studio."],
  ["2016", "First solo exhibition “Violet Hour” in a downtown gallery."],
  ["2019", "Group show at the Contemporary Art Fair — works acquired by private collectors in 9 countries."],
  ["2022", "Artist residency by the sea, which inspired the “Slow Tide” series."],
  ["2025", "Opened an online studio so everyone can bring an original painting home."],
];

export function About() {
  return (
    <div className="relative z-10">
      <PageHeader eyebrow="About" title={`Hello, I'm ${ARTIST_NAME}`} />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet-300/50 to-fuchsia-300/40 blur-2xl" />
            <img
              src={artist}
              alt={ARTIST_NAME}
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-violet-500/25"
            />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="space-y-5 text-lg leading-relaxed text-violet-950/70">
            <p>
              I'm a contemporary painter working with oil and acrylic. My work is about quiet
              moments — the minutes before dusk, the colour of air after rain, the feeling of a
              room filled with soft light.
            </p>
            <p>
              Each canvas is built in many thin layers, and I often return to a painting for weeks
              before it feels finished. Violet, lilac and white are my main language: they can be
              calm and dramatic at the same time.
            </p>
            <p>
              <em>Replace this text with your own story, education and inspirations.</em>
            </p>
            <a
              href="#/contacts"
              className="mt-2 inline-block rounded-full bg-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>

      <section className="mx-auto mt-28 max-w-3xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-medium sm:text-5xl">The journey</h2>
        </Reveal>
        <div className="relative mt-12 border-l-2 border-violet-200 pl-8">
          {timeline.map(([year, text], i) => (
            <Reveal key={year} delay={i * 80} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-violet-500 shadow-md shadow-violet-500/40" />
              <div className="font-display text-3xl font-semibold text-violet-600">{year}</div>
              <p className="mt-1 text-violet-950/70">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-28 max-w-4xl px-6">
        <Reveal>
          <blockquote className="rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-10 text-center text-white shadow-2xl shadow-violet-500/30 sm:p-16">
            <p className="font-display text-3xl italic leading-snug sm:text-4xl">
              “I want every painting to feel like a window that lets a little more light into
              the room.”
            </p>
            <footer className="mt-6 text-sm uppercase tracking-[0.3em] text-violet-100">
              {ARTIST_NAME}
            </footer>
          </blockquote>
        </Reveal>
      </section>
    </div>
  );
}
