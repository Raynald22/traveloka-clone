"use client";

import { useLayoutEffect, useRef, useState, useCallback } from "react";
import { Icon } from "@/shared/components/Icon";
import { BusCouponCard } from "../panels/BusCouponCard";
import { useGetCouponsQuery } from "../../services/bus.service";
import { useMswReady } from "@/shared/providers/MswProvider";

type ArrowState = { left: boolean; right: boolean };

const SHOW_NAVIGATION_THRESHOLD = 2;

export function ClaimCouponsSection() {
  const mswReady = useMswReady();
  const { data, isLoading, error } = useGetCouponsQuery(undefined, { skip: !mswReady });
  const coupons = data?.data ?? [];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<ArrowState>({ left: false, right: false });

  const showNavigation = coupons.length > SHOW_NAVIGATION_THRESHOLD;

  const computeArrows = useCallback(() => {
    if (!showNavigation) return;

    const el = scrollRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const threshold = 8;

    setArrows({
      left: el.scrollLeft > threshold,
      right: el.scrollLeft < max - threshold,
    });
  }, [showNavigation]);

  useLayoutEffect(() => {
    if (!showNavigation) return;

    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => computeArrows();
    el.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => computeArrows());
    ro.observe(el);

    const raf = requestAnimationFrame(() => computeArrows());

    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [showNavigation, computeArrows]);

  const scrollByCard = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    const amount = 500;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="w-240 mx-auto mb-8">
      {/* Header */}
      <div className="mb-6">
        <div className="text-2xl leading-7 font-bold text-[#434343] flex items-center gap-2 mb-3">
          Claim Your Coupons
          <span className="text-2xl">🚌</span>
          <span className="text-2xl">✨</span>
        </div>
        <div className="text-base font-medium leading-6 text-[#8f8f8f] mt-1">
          Get bigger promo using these coupons!
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Fade overlays - only show when navigation is enabled */}
        {showNavigation && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-10 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-10 bg-gradient-to-l from-white to-transparent" />
          </>
        )}

        {/* Left Arrow */}
        {showNavigation && arrows.left && (
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            aria-label="Scroll left"
            className="absolute left-0 top-1/2 z-[3] -translate-x-4 -translate-y-1/2 rounded-full bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-zinc-200 transition hover:bg-zinc-50"
          >
            <Icon name="chevronLeft" className="h-6 w-6 text-zinc-700" />
          </button>
        )}

        {/* Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollSnapType: "x mandatory",
          }}
        >
          {isLoading ? (
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-44 w-80 shrink-0 animate-pulse rounded-xl bg-gray-200" />
              ))}
            </div>
          ) : error ? (
            <div className="text-red-500">Failed to load coupons</div>
          ) : (
            coupons.map((coupon) => (
              <div key={coupon.id} className="shrink-0" style={{ scrollSnapAlign: "start" }}>
                <BusCouponCard {...coupon} />
              </div>
            ))
          )}
        </div>

        {/* Right Arrow */}
        {showNavigation && arrows.right && (
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            aria-label="Scroll right"
            className="absolute right-0 top-1/2 z-[3] translate-x-4 -translate-y-1/2 rounded-full bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-zinc-200 transition hover:bg-zinc-50"
          >
            <Icon name="chevronRight" className="h-6 w-6 text-zinc-700" />
          </button>
        )}
      </div>
    </section>
  );
}
