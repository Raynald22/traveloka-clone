"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";
import {
  DESTINATION_COUNTRIES,
  INTERNATIONAL_FLIGHT_DEALS,
  type DestinationCountry,
  type InternationalFlightDeal,
} from "../../models/internationalFlights.data";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID").format(price);
}

interface FlightDealCardProps {
  deal: InternationalFlightDeal;
}

function FlightDealCard({ deal }: FlightDealCardProps) {
  const hasDiscount = deal.originalPrice > deal.price;

  return (
    <Link
      href={`/flights/search?from=${deal.origin}&to=${deal.destination}&type=roundtrip`}
      className="group block w-64 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md md:w-72"
    >
      {/* Image with badge */}
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={deal.imageUrl}
          alt={`${deal.origin} - ${deal.destination}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
        {/* ROUND-TRIP Badge */}
        <span className="absolute left-3 top-3 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
          {deal.tripType}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Airline */}
        <p className="mb-1 flex items-center gap-1.5 text-xs text-zinc-500">
          <Icon name="flight" className="h-3 w-3" />
          {deal.airline}
        </p>

        {/* Route */}
        <h3 className="text-sm font-semibold text-zinc-900">
          {deal.origin} - {deal.destination}
        </h3>

        {/* Date Range */}
        <p className="mt-1 text-xs text-zinc-500">{deal.dateRange}</p>

        {/* Price */}
        <div className="mt-2">
          {hasDiscount && (
            <p className="text-xs text-zinc-400 line-through">
              Rp {formatPrice(deal.originalPrice)}
            </p>
          )}
          <p className="text-base font-bold text-orange-500">
            Rp {formatPrice(deal.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function InternationalFlightDeals() {
  const [selectedCountry, setSelectedCountry] = useState<DestinationCountry>("Singapore");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const deals = INTERNATIONAL_FLIGHT_DEALS[selectedCountry] || [];

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    const newScrollLeft =
      direction === "left"
        ? scrollRef.current.scrollLeft - scrollAmount
        : scrollRef.current.scrollLeft + scrollAmount;

    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full">
      {/* Header */}
      <h2 className="mb-6 text-xl font-bold text-zinc-900">
        International Flight Best Deals! 🌐
      </h2>

      {/* Country Filter Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {DESTINATION_COUNTRIES.map((country) => {
          const isActive = selectedCountry === country;
          return (
            <button
              key={country}
              onClick={() => setSelectedCountry(country)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              )}
            >
              {country}
            </button>
          );
        })}
      </div>

      {/* Flight Deals Carousel */}
      {deals.length > 0 ? (
        <div className="relative">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute -left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-zinc-50"
              aria-label="Scroll left"
            >
              <Icon name="chevronLeft" className="h-5 w-5 text-zinc-700" />
            </button>
          )}

          {/* Carousel */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide"
          >
            {deals.map((deal) => (
              <FlightDealCard key={deal.id} deal={deal} />
            ))}
          </div>

          {/* Right Arrow */}
          {showRightArrow && deals.length > 3 && (
            <button
              onClick={() => scroll("right")}
              className="absolute -right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-zinc-50"
              aria-label="Scroll right"
            >
              <Icon name="chevronRight" className="h-5 w-5 text-zinc-700" />
            </button>
          )}
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50">
          <p className="text-sm text-zinc-500">
            No flight deals available for {selectedCountry}
          </p>
        </div>
      )}
    </section>
  );
}
