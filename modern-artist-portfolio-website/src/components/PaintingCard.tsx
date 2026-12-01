import type { Painting } from "../data/paintings";
import { PaintingFrame } from "./PaintingFrame";
import { Reveal } from "./Reveal";

export function PaintingCard({ painting, delay = 0 }: { painting: Painting; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <a href={`#/painting/${painting.id}`} className="group block">
        <div className="relative rounded-2xl bg-white p-2 shadow-md shadow-violet-900/5 ring-1 ring-violet-100 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-violet-500/25 group-hover:ring-violet-300">
          <div className="overflow-hidden rounded-xl">
            <div className="transition-transform duration-700 ease-out group-hover:scale-105">
              <PaintingFrame painting={painting} />
            </div>
          </div>
          {!painting.available && (
            <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-700 shadow">
              Sold
            </span>
          )}
        </div>
        <div className="mt-3 px-1 text-center">
          <h3 className="font-display text-xl font-medium text-ink transition-colors duration-300 group-hover:text-violet-600">
            {painting.title}
          </h3>
        </div>
      </a>
    </Reveal>
  );
}
