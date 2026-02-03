import { useState } from "react";
import { cn } from "../utils";

export interface SelectableItem {
  id: string;
  code: string;
  name: string;
  [key: string]: any;
}

export function ArrowButtonSlider<Obj extends SelectableItem>({
  cardWidth,
  cardGap,
  numberCardVisible,
  dataArrayLength,
  children,
}: {
  cardWidth: number;
  cardGap: number;
  numberCardVisible: number;
  dataArrayLength: number;
  children: React.ReactNode;
}) {
  const [page, setPage] = useState(0);

  const divWidth =
    numberCardVisible * cardWidth + (numberCardVisible - 1) * cardGap;
  const maxPage = Math.max(0, Math.ceil(dataArrayLength / numberCardVisible) - 1);
  const isAtStart = page <= 0;
  const isAtEnd = page >= maxPage;
  const stepPx = cardWidth + cardGap;
  const translateX = page * stepPx;

  const goPrev = () => setPage((p) => Math.max(0, p - 1));
  const goNext = () => setPage((p) => Math.min(maxPage, p + 1));

  return (
    <div className="relative" style={{ width: divWidth }}>
      <div className="relative overflow-hidden pb-3">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${translateX}px)` }}
        >
          {children}
        </div>

        {/* Left Arrow */}
        {!isAtStart && (
          <button
            type="button"
            onClick={goPrev}
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full w-9 h-9 flex items-center justify-center transition shadow-md",
              isAtStart
                ? "bg-white/60 text-slate-300 cursor-not-allowed"
                : "bg-white/95 hover:bg-white text-slate-700"
            )}
            aria-label="Previous hotels"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}

        {/* Right Arrow */}
        {!isAtEnd && (
          <button
            type="button"
            onClick={goNext}
            disabled={isAtEnd}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full w-9 h-9 flex items-center justify-center transition shadow-md",
              isAtEnd
                ? "bg-white/60 text-slate-300 cursor-not-allowed"
                : "bg-white/95 hover:bg-white text-slate-700"
            )}
            aria-label="Next hotels"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
