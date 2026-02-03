"use client";
import type { RecommendedHotels } from "../../models/hotel.types";
import { Card } from "@/shared/components/Card";

interface RecommendedHotelsProps {
  recommendation: RecommendedHotels[];
  isLoading?: boolean;
}

export function RecommendedHotels({
  recommendation,
  isLoading,
}: RecommendedHotelsProps) {
  if (isLoading) {
    return (
      <section className="space-y-4">
        <h2 className="text-center text-lg font-bold">
          Traveloka&apos;s Recommended Hotels
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="h-48 animate-pulse bg-zinc-100">
              <div />
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (!recommendation || recommendation.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h2 className="text-center text-2xl font-bold">
        Traveloka&apos;s Recommended Hotels
      </h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pt-8">
        {recommendation.map((recom) => (
          <Card
            key={recom.id}
            className="group cursor-pointer overflow-hidden transition hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={recom.imageUrl}
                alt={recom.country}
                className="h-full w-full object-cover transition group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold">{recom.country}</h3>
                <p className="mt-1 opacity-90">
                  {recom.hotel_count.toLocaleString()} available hotels
                </p>
              </div>

              {/* Button overlay - hidden by default, visible on hover */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <button className="rounded border-2 border-white px-6 py-2 font-semibold text-white">
                  See available hotels
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
