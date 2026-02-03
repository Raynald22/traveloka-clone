"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/shared/components/Icon";
import { TRAVEL_ARTICLES } from "../../models/travelArticles.data";

export function TravelArticles() {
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
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#0194F3]"
        >
          <path
            d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 7H17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M7 11H17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M7 15H12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <h2 className="text-xl font-bold text-zinc-900">
          Read on and kickstart your adventure
        </h2>
      </div>

      {/* Article Cards */}
      <div className="relative">
        {/* Navigation Arrow - Right only */}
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
          {TRAVEL_ARTICLES.map((article) => (
            <Link
              key={article.id}
              href={article.href}
              className="shrink-0 w-[280px] group"
            >
              {/* Image */}
              <div className="relative h-[160px] rounded-lg overflow-hidden mb-3">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="font-semibold text-zinc-900 text-sm mb-2 line-clamp-2 group-hover:text-[#0194F3] transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-zinc-500">{article.author}</p>
                <p className="text-xs text-zinc-400">{article.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
