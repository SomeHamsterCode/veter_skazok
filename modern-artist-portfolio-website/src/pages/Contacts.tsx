import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";

const contacts = [
  { label: "Email", value: "hello@elenamarlowe.art", href: "mailto:hello@elenamarlowe.art" },
  { label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { label: "Studio", value: "12 Lilac Street, Art District", href: undefined },
  { label: "Instagram", value: "@elenamarlowe.art", href: "https://instagram.com" },
];

const field =
  "w-full rounded-2xl border border-violet-100 bg-white/80 px-5 py-3.5 text-sm outline-none transition-all duration-300 placeholder:text-violet-950/35 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-200/60";

export function Contacts() {
  const [sent, setSent] = useState(false);

  return (
    <div className="relative z-10">
      <PageHeader
        eyebrow="Contacts"
        title="Let's talk about art"
        text="Questions about a painting, a commission or shipping? I reply within one day."
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-5">
        <Reveal className="space-y-4 lg:col-span-2">
          {contacts.map((c) => {
            const inner = (
              <>
                <div className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-500">
                  {c.label}
                </div>
                <div className="mt-1 font-display text-2xl font-medium">{c.value}</div>
              </>
            );
            const cls =
              "block rounded-3xl border border-violet-100 bg-white/70 p-6 shadow-lg shadow-violet-900/5 backdrop-blur-md transition-all duration-500";
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                className={`${cls} hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/20`}
              >
                {inner}
              </a>
            ) : (
              <div key={c.label} className={cls}>
                {inner}
              </div>
            );
          })}
        </Reveal>

        <Reveal delay={150} className="lg:col-span-3">
          <div className="rounded-3xl border border-violet-100 bg-white/80 p-6 shadow-2xl shadow-violet-500/10 backdrop-blur-md sm:p-10">
            {sent ? (
              <div className="animate-page py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-3xl text-white shadow-lg shadow-violet-500/40">
                  ✓
                </div>
                <h3 className="mt-6 font-display text-3xl font-medium">Thank you!</h3>
                <p className="mt-2 text-violet-950/60">Your message was sent. I'll reply very soon.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-violet-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h3 className="font-display text-3xl font-medium">Send a message</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required className={field} placeholder="Your name" />
                  <input required type="email" className={field} placeholder="Email" />
                </div>
                <input className={field} placeholder="Subject (e.g. painting title)" />
                <textarea required rows={6} className={field} placeholder="Your message" />
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-violet-500/40 sm:w-auto"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
