import type { Painting } from "../data/paintings";
import { pad } from "../data/paintings";
import { cn } from "../utils/cn";

interface Props {
  painting: Painting;
  className?: string;
  large?: boolean;
}

/** Shows the painting photo if provided, otherwise an elegant empty placeholder square. */
export function PaintingFrame({ painting, className, large }: Props) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden bg-gradient-to-br from-violet-100 via-white to-fuchsia-100",
        className,
      )}
    >
      {painting.image ? (
        <img
          src={painting.image}
          alt={painting.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="shimmer absolute inset-0 overflow-hidden" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-violet-300">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={large ? "h-16 w-16" : "h-8 w-8 sm:h-10 sm:w-10"}
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <span className={cn("font-display tracking-widest", large ? "text-2xl" : "text-sm")}>
              № {pad(painting.id)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
