"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { useGetHeroBannerQuery } from "../../services/bus.service";
import { useMswReady } from "@/shared/providers/MswProvider";

const BANNER_WIDTH = 476;
const BANNER_GAP = 16;
const TEXT_WIDTH = 480;
const TEXT_GAP = 24;

const HERO_TITLE = "Book Bus Travel Shuttle Tickets with Promo Price in Traveloka";
const HERO_DESCRIPTION =
  "Booking bus and travel shuttle tickets is now as easy as shopping online from Traveloka online agent ticket. Find complete information of bus and travel routes, schedules, boarding points, facilities, and ticket prices in Traveloka Lifestyle SuperApp.";

export function BusHeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const mswReady = useMswReady();
  const { data } = useGetHeroBannerQuery(undefined, { skip: !mswReady });

  // Sort banners by startDate (newest first)
  const banners = useMemo(() => {
    const items = data?.data ?? [];
    return [...items].sort(
      (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );
  }, [data?.data]);

  const hasBanners = banners.length > 0;
  const maxIndex = Math.max(0, banners.length - 2); // Allow scrolling until last 2 banners visible

  const onPrev = () => {
    if (hasBanners && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const onNext = () => {
    if (hasBanners && currentIndex < maxIndex) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // Calculate slide offset: first slide shows text, subsequent slides scroll through banners
  const slideOffset =
    currentIndex === 0
      ? 0
      : TEXT_WIDTH + TEXT_GAP + (currentIndex - 1) * (BANNER_WIDTH + BANNER_GAP);

  // Slider disabled states
  const isPrevDisabled = !hasBanners || currentIndex === 0;
  const isNextDisabled = !hasBanners || currentIndex >= maxIndex;

  return (
    <section
      className="w-full h-[330px] text-white overflow-hidden"
      style={{
        backgroundColor: "#49b3e8",
        backgroundImage: "linear-gradient(3.141592653589793rad, rgba(0, 160, 255, 0), rgba(7, 112, 205, 1))",
      }}
    >
      <div className="pt-8 ">
        <div
          className="flex items-start transition-transform duration-500 fade-in"
          style={{
            paddingLeft: 270,
            transform: hasBanners ? `translateX(-${slideOffset}px)` : undefined,
          }}
        >
          {/* Left - Hero Text (fades when scrolling past first position) */}
          <div
            className={cn(
              "shrink-0 transition-opacity duration-500 w-[488px] pr-5",
              hasBanners && currentIndex > 0 ? "opacity-0" : "opacity-100"
            )}
            style={{ width: TEXT_WIDTH, marginRight: TEXT_GAP }}
          >
            <h1 className="text-2xl font-bold mb-4">{HERO_TITLE}</h1>
            <p className="text-base font-medium">{HERO_DESCRIPTION}</p>
          </div>

          {/* Right - Promo Banners (conditional based on per-banner date) */}
          {hasBanners && (
            <div className="flex shrink-0 -mt-5" style={{ gap: BANNER_GAP }}>
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="relative shrink-0 rounded-md overflow-hidden cursor-pointer hover:opacity-95 transition"
                  style={{ width: BANNER_WIDTH, height: 230 }}
                >
                  <Image
                    src={banner.imageUrl}
                    alt={banner.alt}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Slider controls - always visible, disabled when no banners */}
        <div className="flex items-center justify-center text-white">
          <button
            onClick={onPrev}
            disabled={isPrevDisabled}
            className={cn(
              "p-2 rounded-full transition mr-20 cursor-pointer",
              isPrevDisabled ? "opacity-50 cursor-not-allowed" : ""
            )}
            aria-label="Previous promo"
          >
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <span className="text-xs font-medium leading-4 cursor-pointer">See more promos</span>

          <button
            onClick={onNext}
            disabled={isNextDisabled}
            className={cn(
              "p-2 rounded-full transition ml-20 cursor-pointer",
              isNextDisabled ? "opacity-50 cursor-not-allowed" : ""
            )}
            aria-label="Next promo"
          >
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
