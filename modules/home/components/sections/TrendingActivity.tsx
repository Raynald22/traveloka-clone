"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";
import {
  type ActivityCategory,
  ACTIVITY_CATEGORIES,
  getActivitiesByCategory,
  formatActivityPrice,
} from "../../models/trendingActivity.data";

export function TrendingActivity() {
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>("Attraction");
  const scrollRef = useRef<HTMLDivElement>(null);

  const activities = getActivitiesByCategory(selectedCategory);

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
      <h2 className="text-2xl font-bold text-zinc-900 mb-6">Trending Activity</h2>

      {/* Category Tabs */}
      <div className="flex gap-2 mb-6">
        {ACTIVITY_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-semibold transition-all",
              selectedCategory === category
                ? "bg-[#0194F3] text-white"
                : "bg-white text-[#0194F3] border border-[#0194F3] hover:bg-blue-50"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Activity Cards Carousel */}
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
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="shrink-0 w-[280px] bg-white rounded-lg border border-zinc-200 overflow-hidden hover:shadow-md transition cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-[180px]">
                <Image
                  src={activity.imageUrl}
                  alt={activity.title}
                  fill
                  className="object-cover"
                  unoptimized
                />

                {/* Location Badge */}
                <span className="absolute left-3 top-3 bg-[#FF5E1F] text-white text-xs font-semibold px-2 py-1 rounded flex items-center gap-1">
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                    <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 7 5 7s5-3.25 5-7c0-2.76-2.24-5-5-5zm0 6.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
                  </svg>
                  {activity.location}
                </span>

                {/* Discount Badge */}
                <span className="absolute right-3 bottom-3 bg-[#FF5E1F] text-white text-xs font-bold px-2 py-1 rounded">
                  Save {activity.discountPercent}%
                </span>
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="font-semibold text-zinc-900 text-sm mb-1 line-clamp-1">
                  {activity.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-xs text-zinc-600 mb-2">
                  <span className="text-[#0194F3] font-semibold">{activity.rating}/10</span>
                  <span>•</span>
                  <span>{activity.reviewCount} reviews</span>
                </div>

                {/* Price */}
                <div>
                  <span className="text-xs text-zinc-400 line-through mr-2">
                    {formatActivityPrice(activity.originalPrice)}
                  </span>
                  <span className="text-[#FF5E1F] font-bold">
                    {formatActivityPrice(activity.discountedPrice)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* See All Button */}
      <div className="flex justify-center mt-6">
        <button className="flex items-center gap-1 px-6 py-2 border border-zinc-300 rounded-full text-zinc-700 font-semibold hover:bg-zinc-50 transition">
          See All
          <Icon name="chevronRight" className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
