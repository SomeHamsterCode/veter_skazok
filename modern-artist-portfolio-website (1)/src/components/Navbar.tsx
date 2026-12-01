import { useEffect, useState } from "react";
import type { Route } from "../hooks";
import { useScrolled } from "../hooks";
import { cn } from "../utils/cn";

export const ARTIST_NAME = "Elena Marlowe";

const links = [
  { href: "#/", label: "Home", match: ["home"] },
  { href: "#/catalog", label: "Catalog", match: ["catalog", "painting"] },
  { href: "#/about", label: "About", match: ["about"] },
  { href: "#/delivery", label: "Delivery", match: ["delivery"] },
  { href: "#/contacts", label: "Contacts", match: ["contacts"] },
];

export function Navbar({ route }: { route: Route }) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [route]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-all duration-500",
          scrolled || open
            ? "border-violet-200/70 bg-white/80 shadow-lg shadow-violet-500/10"
            : "border-white/40 bg-white/55 shadow-md shadow-violet-900/5",
        )}
      >
        <a href="#/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white transition-transform duration-500 group-hover:rotate-180">
            <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
          </span>
          <span className="font-display text-xl font-semibold tracking-wide text-ink">
            {ARTIST_NAME}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = l.match.includes(route.name);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                    active
                      ? "bg-violet-600 text-white shadow-md shadow-violet-500/30"
                      : "text-violet-950/70 hover:bg-violet-100 hover:text-violet-700",
                  )}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-violet-900 md:hidden"
        >
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded bg-current transition-all duration-300",
              open ? "rotate-45" : "-translate-y-1.5",
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded bg-current transition-all duration-300",
              open ? "opacity-0" : "opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded bg-current transition-all duration-300",
              open ? "-rotate-45" : "translate-y-1.5",
            )}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 -z-10 flex flex-col items-center justify-center gap-2 bg-white/95 backdrop-blur-2xl transition-all duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            style={{ transitionDelay: open ? `${i * 70 + 100}ms` : "0ms" }}
            className={cn(
              "font-display text-4xl transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              route.name !== "home" || l.href !== "#/"
                ? l.match.includes(route.name)
                  ? "text-violet-600"
                  : "text-ink"
                : "text-violet-600",
            )}
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
