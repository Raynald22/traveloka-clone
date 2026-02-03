"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";
// import { Image } from "next/image";
import {
  DESTINATION_CITIES,
  DOMESTIC_FLIGHT_DEALS,
  type DestinationCity,
  type DomesticFlightDeal,
} from "../../models/domesticFlights.data";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID").format(price);
}

interface FlightDealCardProps {
  deal: DomesticFlightDeal;
}

function FlightDealCard({ deal }: FlightDealCardProps) {
  return (
    <Link
      href={`/flights/search?from=${deal.origin}&to=${deal.destinationCity}`}
      className="group block w-64 shrink-0 overflow-hidden rounded-t-md rounded-b-lg border border-zinc-200 bg-white transition-shadow hover:shadow-md md:w-72"
    >
      {/* Image with badge */}
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={deal.imageUrl}
          alt={`${deal.origin} - ${deal.destination}`}
          fill
          className="object-cover"
          unoptimized
        />
        {/* ONE-WAY Badge */}
        <span className="absolute rounded bg-zinc-800/90 px-2 py-1 text-sm font-bold text-white">
          {deal.tripType}
        </span>
      </div>

      {/* Content */}
      <div className="px-2 py-2">
        <h3 className="text-sm font-semibold text-zinc-900">
          {deal.origin} - {deal.destination}
        </h3>
        <p className="mt-1 shrink flex items-center gap-1.5 text-xs font-medium text-[#8f8f8f]">
          <Image src={deal.icon} alt="" className="h-3.5 w-3.5" width={14} height={14} />
          {deal.date}
        </p>
        <p className="mb-2 shrink text-sm font-bold text-orange-500">
          Rp {formatPrice(deal.price)}
        </p>
      </div>
    </Link>
  );
}

export function DomesticFlightDeals() {
  const [selectedCity, setSelectedCity] = useState<DestinationCity>("Bali");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const deals = DOMESTIC_FLIGHT_DEALS[selectedCity] || [];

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
    <section className="w-full px-3">
      {/* Header */}
      <h2 className="mb-3 text-2xl font-bold text-[#434343]">
        Domestic Flight Best Deals for You ✈️
      </h2>

      {/* City Filter Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {DESTINATION_CITIES.map((city) => {
          const isActive = selectedCity === city;
          return (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={cn(
                "shrink-0 rounded-full px-3 py-2 text-sm font-bold transition-all",
                isActive
                  ? "bg-[#0770cd] text-white"
                  : "bg-[#f7f9fa] text-[#0770cd] hover:bg-zinc-200"
              )}
            >
              {city}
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
            No flight deals available for {selectedCity}
          </p>
        </div>
      )}
    </section>
  );
}
