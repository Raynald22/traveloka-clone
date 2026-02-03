"use client";

import { useMemo, useState, useEffect } from "react";
import { SectionHeader } from "@/shared/components/SectionHeader";
import { HotelCard } from "./ui/HotelCard";
import { HorizontalScroller } from "@/shared/components/HorizontalScroller";
import { CityPills } from "./ui/CityPills";
import { Destination, Hotel } from "../../models/hotel.types";

interface FeaturedDomesticProps {
  domestic: Destination[];
  isLoading?: boolean;
}

export function FeaturedDomesticHotels({
  domestic,
  isLoading,
}: FeaturedDomesticProps) {
  const hotels = useMemo(
    () => (domestic ?? []).flatMap((d) => d.hotels ?? ([] as Hotel[])),
    [domestic]
  );

  const cities = useMemo(() => {
    const unique = Array.from(
      new Set((domestic ?? []).map((d) => d.city).filter(Boolean))
    ) as string[];
    console.log("Cities from domestic:", unique);
    return unique;
  }, [domestic]);

  // Set kota pertama sebagai aktif jika ada kota, jika tidak maka kosong
  const [activeCity, setActiveCity] = useState(
    cities.length > 0 ? cities[0] : ""
  );

  useEffect(() => {
    if (cities.length === 0) return;

    if (!activeCity || !cities.includes(activeCity)) {
      const t = window.setTimeout(() => {
        setActiveCity(cities[0]);
      }, 0);
      return () => window.clearTimeout(t);
    }
  }, [cities, activeCity]);

  // Filter hotels berdasarkan kota aktif
  const visibleHotels = useMemo(() => {
    if (!activeCity) return hotels;

    // Cari domestic dengan city yang sesuai
    const domesticForCity = (domestic ?? []).find((d) => d.city === activeCity);
    return domesticForCity?.hotels ?? [];
  }, [domestic, activeCity, hotels]);

  if (isLoading) {
    return (
      <section className="space-y-4">
        <SectionHeader
          title="Explore Beautiful Indonesia"
          subtitle="Stay smart, save more"
          actionLabel="See all"
        />
        <p className="text-sm text-zinc-600 -mt-2">Stay smart, save more</p>
        <div className="flex flex-col gap-4">
          <div>
            <div className="h-10 w-full animate-pulse rounded-full bg-zinc-100" />
          </div>
          <HorizontalScroller>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-72 h-56">
                <div className="h-full w-full animate-pulse rounded-lg bg-zinc-100" />
              </div>
            ))}
          </HorizontalScroller>
        </div>
      </section>
    );
  }

  if (!hotels || hotels.length === 0 || cities.length === 0) return null;

  return (
    <section className="space-y-4">
      <SectionHeader
        title="Explore Beautiful Indonesia"
        subtitle="Stay smart, save more"
        actionLabel="See all"
      />

      {/* Hanya render CityPills jika ada kota */}
      {cities.length > 0 && (
        <CityPills
          items={cities}
          active={activeCity}
          onChange={setActiveCity}
        />
      )}

      <div className="relative -mx-4">
        <HorizontalScroller className="px-4">
          {visibleHotels.slice(0, 8).map((h) => {
            const cardModel = {
              id: h.id,
              name: h.name,
              city:
                activeCity ||
                (domestic?.find((d) => d.hotels?.some((x) => x.id === h.id))
                  ?.city ??
                  undefined),
              location: h.location,
              imageUrl: h.image,
              price: h.pricing?.discounted,
              originalPrice: h.pricing?.original,
              currency: h.currency,
              rating: h.rating?.score,
              starRating: h.rating?.stars,
              reviewCount: h.rating?.reviews,
              discount:
                h.pricing?.original && h.pricing?.discounted
                  ? Math.round(
                      ((h.pricing.original - h.pricing.discounted) /
                        h.pricing.original) *
                        100
                    )
                  : undefined,
            };

            return <HotelCard key={h.id} hotel={cardModel} />;
          })}
        </HorizontalScroller>
      </div>
    </section>
  );
}
