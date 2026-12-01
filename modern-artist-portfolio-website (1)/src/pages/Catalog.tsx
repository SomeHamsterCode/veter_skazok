import { useState } from "react";
import { paintings } from "../data/paintings";
import { PaintingCard } from "../components/PaintingCard";
import { PageHeader } from "../components/PageHeader";
import { cn } from "../utils/cn";

const filters = ["All", "Available", "Sold"] as const;

export function Catalog() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = paintings.filter((p) =>
    filter === "All" ? true : filter === "Available" ? p.available : !p.available,
  );

  return (
    <div className="relative z-10">
      <PageHeader
        eyebrow="Collection"
        title="Paintings catalog"
        text="Choose a painting to see its size, price and story."
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-full border border-violet-100 bg-white/70 p-1 shadow-md shadow-violet-900/5 backdrop-blur-md">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  filter === f
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/30"
                    : "text-violet-900/70 hover:text-violet-700",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          key={filter}
          className="grid grid-cols-2 gap-5 sm:gap-7 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {list.map((p, i) => (
            <PaintingCard key={p.id} painting={p} delay={(i % 5) * 70} />
          ))}
        </div>
      </div>
    </div>
  );
}
