import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { cn } from "../utils/cn";

const steps = [
  ["01", "Choose & inquire", "Pick a painting and send me a message. I confirm availability within 24 hours."],
  ["02", "Payment", "Pay by bank transfer or card via a secure invoice. Your painting is reserved for you."],
  ["03", "Careful packing", "Paintings are wrapped in acid-free paper, foam and a rigid wooden or cardboard crate."],
  ["04", "Shipping", "Dispatched within 3–5 business days with tracking and full insurance."],
];

const zones = [
  ["Local (same country)", "2–5 days", "from $25"],
  ["Europe", "5–10 days", "from $60"],
  ["USA & Canada", "7–14 days", "from $90"],
  ["Rest of the world", "10–21 days", "from $120"],
];

const faq = [
  ["Is shipping insured?", "Yes. Every parcel is insured for the full value of the painting until it is in your hands."],
  ["Who pays customs and import taxes?", "Import duties and taxes (if any) are paid by the buyer according to local regulations."],
  ["Can I return a painting?", "You have 14 days after delivery to return an original painting in its original packaging. Return shipping is covered by the buyer."],
  ["Do you deliver framed paintings?", "Most works are gallery-wrapped canvases that hang without a frame. Framing can be arranged on request."],
];

export function Delivery() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="relative z-10">
      <PageHeader
        eyebrow="Delivery"
        title="From my studio to your wall"
        text="Safe, insured and tracked shipping to anywhere in the world."
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 100}>
            <div className="h-full rounded-3xl border border-violet-100 bg-white/70 p-7 shadow-lg shadow-violet-900/5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/20">
              <div className="text-gradient font-display text-5xl font-semibold">{n}</div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-violet-950/65">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="mx-auto mt-24 max-w-3xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-medium">Shipping rates</h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-violet-100 bg-white/80 shadow-xl shadow-violet-900/5 backdrop-blur-md">
            <div className="grid grid-cols-3 bg-violet-600 px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white">
              <span>Destination</span>
              <span>Time</span>
              <span className="text-right">Cost</span>
            </div>
            {zones.map(([z, t, c]) => (
              <div
                key={z}
                className="grid grid-cols-3 items-center border-t border-violet-100 px-6 py-4 text-sm transition-colors hover:bg-violet-50"
              >
                <span className="font-medium">{z}</span>
                <span className="text-violet-950/60">{t}</span>
                <span className="text-right font-semibold text-violet-700">{c}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-violet-950/50">
            Final cost depends on the size and weight of the painting. Large works are quoted individually.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-6">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-medium">Questions</h2>
        </Reveal>
        <div className="mt-8 space-y-3">
          {faq.map(([q, a], i) => (
            <Reveal key={q} delay={i * 70}>
              <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white/80 backdrop-blur-md">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium"
                >
                  {q}
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600 transition-transform duration-300",
                      open === i && "rotate-45",
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-500",
                    open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-violet-950/65">{a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
