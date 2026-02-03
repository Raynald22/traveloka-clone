"use client";

import { Card } from "@/shared/components/Card";
import { SimpleStarRating } from "@/shared/components/StarRating";
import { Icon } from "@/shared/components/Icon";

export type HotelCardModel = {
  id: string;
  name: string;
  city?: string;
  location?: string;
  imageUrl?: string;
  price?: number;
  originalPrice?: number;
  currency?: string;
  rating?: number;
  reviewCount?: number;
  discount?: number;
  starRating?: number;
};

// Fungsi helper untuk format review count
function formatReviewCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
}

export function HotelCard({
  hotel,
  onClick,
  className,
}: {
  hotel: HotelCardModel;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Card
      className={`w-[225px] min-h-[250px] shrink-0 cursor-pointer transition shadow-lg hover:shadow-xl ${
        className ?? ""
      }`}
    >
      <div onClick={onClick}>
        <div className="relative aspect-[225/112] w-full overflow-hidden rounded-t-md">
          <img
            src={hotel.imageUrl}
            alt={hotel.name}
            className="h-full w-full object-cover transition-transform hover:scale-105"
          />
          {(hotel.discount ?? 0) > 20 && (
            <div className="absolute right-1 bottom-3 rounded-md bg-orange-500 px-2 py-1 text-xs font-bold text-white">
              Save {hotel.discount}%
            </div>
          )}
          <div className="absolute left-0 top-0 flex items-center justify-center gap-1 rounded-md bg-[#235D9F] px-2 py-1 text-xs font-semibold text-white">
            <Icon name="location" className="h-4 w-4" />
            {hotel.location ?? hotel.city}
          </div>
        </div>

        <div className="p-3">
          <h3 className="font-semibold text-zinc-900 text-sm mb-1">
            {hotel.name}
          </h3>

          <div className="mb-1">
            <SimpleStarRating rating={hotel.starRating ?? 0} size={10} />
          </div>

          <div className="flex items-center gap-2 mb-1">
            <div className="text-xs font-medium text-[#0194f3]">
              {(hotel.rating ?? 0).toFixed(1)}/10
            </div>
            <span className="text-xs text-zinc-600">
              {formatReviewCount(hotel.reviewCount ?? 0).toLocaleString()} reviews
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-left w-full">
              {hotel.originalPrice && (
                <div className="text-xs text-zinc-400 line-through">
                  {hotel.currency}{" "}
                  {hotel.originalPrice?.toLocaleString("id-ID")}
                </div>
              )}
              <div className="text-sm font-bold text-orange-500">
                {hotel.currency} {hotel.price?.toLocaleString("id-ID")}
              </div>

              <div className="text-sm font-semibold text-zinc-500">
                {/* Priority 1: big discount */}
                {(hotel.discount ?? 0) > 20 ? (
                  <span>Lower price than usual</span>
                ) : /* Priority 2: high rating */
                (hotel.rating || 0) >= 9.0 ? (
                  <span>Highly rated</span>
                ) : /* Priority 3: many reviews */
                (hotel.reviewCount || 0) > 5000 ? (
                  <span>Popular choice</span>
                ) : (
                  /* Default: Booking activity */
                  <span>Booked 6 times on your stay date</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
