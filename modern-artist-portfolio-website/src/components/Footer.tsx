import { ARTIST_NAME } from "./Navbar";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-violet-200/60 bg-white/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm text-violet-950/60 md:flex-row">
        <div className="text-center md:text-left">
          <div className="font-display text-2xl font-semibold text-ink">{ARTIST_NAME}</div>
          <div>Original paintings · Made with love in the studio</div>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            ["Home", "#/"],
            ["Catalog", "#/catalog"],
            ["About", "#/about"],
            ["Delivery", "#/delivery"],
            ["Contacts", "#/contacts"],
          ].map(([l, h]) => (
            <li key={h}>
              <a href={h} className="transition-colors hover:text-violet-600">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div>© {new Date().getFullYear()} {ARTIST_NAME}</div>
      </div>
    </footer>
  );
}
