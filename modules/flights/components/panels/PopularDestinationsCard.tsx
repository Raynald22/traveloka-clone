"use client";

import { Card } from "@/shared/components/Card";
import { Icon } from "@/shared/components/Icon";

export default function PopularDestinationsCard(hotel: {
  city: string;
  country: string;
  location: string;
  name: string;
  discount: number | null;
  rating: number;
  reviewCount: number;
  initialPrice: string | null;
  pricePerNight: string;
  imageUrl: string;
  info: string;
  trend: string;
  hotelStar: number;
}) {
  return (
    <Card className="group h-full flex flex-col overflow-hidden shadow-lg z-9">
      {/* IMAGE */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={hotel.imageUrl}
          alt={hotel.city}
          className="h-full w-full object-cover"
        />

        <div className="absolute left-0 top-0 rounded-br-md bg-[#235d9F] px-3 py-1.5 text-xs font-semibold text-white flex gap-2">
          <Icon name="location" size={12}/>
          {hotel.location}
        </div>

        <div className="absolute right-0 top-0 px-3 py-1.5 text-xs font-semibold text-white flex gap-2">
          <Icon name="bookmark" />
        </div>

        {hotel.discount && (
          <div className="absolute bottom-3 right-0 rounded-md bg-orange-500 p-1 text-xs font-bold text-white">
            HEMAT {hotel.discount}%
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 p-4 gap-0 ">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
          {hotel.name}
        </h3>

        <div className="">
          <Stars n={hotel.hotelStar} />
        </div>

        <div className="mt-1 text-xs text-slate-600">
          <span className="font-semibold text-[#0194f3]">
            {hotel.rating.toFixed(1)}/10
          </span>
          <span className="text-slate-400"> • </span>
          <span>{hotel.reviewCount} reviews</span>
        </div>

        {hotel.initialPrice ? (
          <div className="mt-2 text-xs text-slate-400 line-through">
            Rp {hotel.initialPrice.toLocaleString()}
          </div>
        ) : (
          <div className="mt-2 h-4" />
        )}

        {/* PUSH BOTTOM */}
        {/* <div className="flex-1" /> */}

        <div className="text-base font-bold text-red-600">
          Rp {hotel.pricePerNight.toLocaleString()}
        </div>

        <div className="mt-1 min-h-[1.25rem] text-sm font-semibold text-slate-600">
          {hotel.info}
        </div>
      </div>
    </Card>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const active = i < n;
        return (
          <span
            key={i}
            className={active ? "text-yellow-400" : "text-slate-200"}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
