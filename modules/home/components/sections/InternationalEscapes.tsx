"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/shared/components/Icon";
import { INTERNATIONAL_ESCAPES } from "../../models/internationalEscapes.data";

export function InternationalEscapes() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section>
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">🕶️</span>
        <h2 className="text-xl font-bold text-zinc-900">
          International escapes: get the guides
        </h2>
      </div>

      {/* Destination Cards */}
      <div className="relative">
        {/* Navigation Arrows */}
        <button
          onClick={() => scroll("left")}
          className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-zinc-50 transition"
          aria-label="Scroll left"
        >
          <Icon name="chevronLeft" className="w-5 h-5 text-zinc-600" />
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-zinc-50 transition"
          aria-label="Scroll right"
        >
          <Icon name="chevronRight" className="w-5 h-5 text-zinc-600" />
        </button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {INTERNATIONAL_ESCAPES.map((escape) => (
            <Link
              key={escape.id}
              href={escape.href}
              className="shrink-0 w-[220px] group"
            >
              <div className="relative h-[280px] rounded-lg overflow-hidden">
                <Image
                  src={escape.imageUrl}
                  alt={escape.city}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Text Content */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-bold">{escape.city}</h3>
                  <p className="text-sm opacity-90">{escape.country}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
