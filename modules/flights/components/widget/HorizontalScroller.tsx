"use client";

import { useRef } from "react";

export default function HorizontalScroller({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByPx = (px: number) => {
    scrollerRef.current?.scrollBy({ left: px, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* LIST */}
      <div
        ref={scrollerRef}
        className="
          flex gap-4 overflow-x-auto scroll-smooth
          snap-x snap-mandatory
          px-1 py-2
          [scrollbar-width:none] [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {children}
      </div>

      {/* LEFT */}
      <button
        type="button"
        onClick={() => scrollByPx(-340)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-full bg-white shadow-lg ring-1 ring-black/10 grid place-items-center hover:bg-slate-50"
        aria-label="Scroll left"
      >
        <span className="text-xl">‹</span>
      </button>

      {/* RIGHT */}
      <button
        type="button"
        onClick={() => scrollByPx(340)}
        className="
          absolute right-2 top-1/2 -translate-y-1/2 z-20
          h-12 w-12 rounded-full bg-white shadow-lg ring-1 ring-black/10
          grid place-items-center hover:bg-slate-50
        "
        aria-label="Scroll right"
      >
        <span className="text-xl">›</span>
      </button>
    </div>
  );
}
