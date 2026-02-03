"use client";

import Image from "next/image";
import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";

export interface JRPassCardProps {
  id: string;
  image: string;
  title: string;
  displayTitle: string;
  location: string;
  locationColor?: "red" | "blue" | "green";
  badges?: string[];
  deliveryLocation?: string;
  rating: number;
  reviewCount: number;
  originalPrice: number;
  discountedPrice: number;
  className?: string;
  onSave?: () => void;
  variant?: "default" | "white-card";
}

export function JRPassCard({
  image,
  title,
  displayTitle,
  location,
  locationColor = "red",
  badges = [],
  deliveryLocation,
  rating,
  reviewCount,
  originalPrice,
  discountedPrice,
  className,
  onSave,
  variant = "default",
}: JRPassCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID").format(price);
  };

  const locationColors = {
    red: "bg-[#FF6D70] text-white",
    blue: "bg-[#0194F3] text-white",
    green: "bg-[#00AA5B] text-white",
  };

  return (
    <div
      className={cn(
        "group flex flex-col overflow-hidden w-[213px] shrink-0",
        className
      )}
    >
      {/* Image Container with Overlay Content */}
      <div className="relative h-[212px] overflow-hidden bg-zinc-100 rounded-xl">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Gradient overlay for text readability (only for default variant) */}
        {variant === "default" && (
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
        )}

        {/* Location Badge - Top Left Corner */}
        <div className="absolute left-0 top-0 z-10">
          <span className={cn("rounded-br-lg px-2.5 py-1 text-base font-semibold", locationColors[locationColor])}>
            {location}
          </span>
        </div>

        {/* Save Button - Top Right */}
        <button
          type="button"
          onClick={onSave}
          className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-md transition"
        >
          <Icon name="bookmark" className="h-6 w-6 text-white" />
        </button>

        {/* Overlay Content - Bottom (only for default variant) */}
        {variant === "default" && (
          <div className="absolute bottom-0 left-0 right-0 z-10 p-3">
            {/* Display Title on Image */}
            <h3 className="text-base font-bold leading-tight text-white whitespace-pre-line">
              {displayTitle}
            </h3>

            {/* Badges */}
            {badges.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {badges.map((badge, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[10px] font-bold",
                      badge === "DELIVERY" || badge === "PICK-UP/DELIVERY"
                        ? "bg-[#FFB800] text-zinc-900"
                        : "bg-[#0194F3] text-white"
                    )}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {/* Delivery Location */}
            {deliveryLocation && (
              <div className="mt-1.5 flex items-center gap-1">
                <Icon name="mapPin" className="h-3 w-3 text-[#0194F3]" />
                <span className="text-[10px] font-medium text-white bg-[#0194F3]/80 px-1.5 py-0.5 rounded">
                  {deliveryLocation}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div
        className={cn(
          "flex flex-1 flex-col",
          variant === "white-card"
            ? "bg-white rounded-b-xl p-3 shadow-md -mt-2"
            : "pt-2"
        )}
      >
        {/* Full Title */}
        <h4 className="mb-1 line-clamp-2 text-sm font-bold text-[#434343] leading-4">
          {title}
        </h4>

        {/* Rating */}
        <div className="mb-1 flex items-center gap-1 text-xs">
          <span className="font-semibold text-[#0194F3]">{rating}/10</span>
          <span className="text-[#687176]">· {reviewCount} reviews</span>
        </div>

        {/* Price */}
        <div>
          {originalPrice > discountedPrice && (
            <p className="text-xs text-[#687176] line-through">
              Rp {formatPrice(originalPrice)}
            </p>
          )}
          <p className="text-sm font-bold text-[#F96D01]">
            Rp {formatPrice(discountedPrice)}
          </p>
        </div>
      </div>
    </div>
  );
}
