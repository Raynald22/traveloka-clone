'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { Card } from '@/shared/components/Card';
import type { Hotel } from '../../services/home.api';

interface FeaturedHotelsProps {
  hotels: Hotel[];
  isLoading?: boolean;
}

export function FeaturedHotels({ hotels, isLoading }: FeaturedHotelsProps) {
  const t = useTranslations();

  if (isLoading) {
    return (
      <section className="space-y-4">
        <SectionHeader title={t("homepage.stayCozy")} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="h-80 animate-pulse bg-zinc-100">
              <div />
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (!hotels || hotels.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <SectionHeader
        title={t("homepage.stayCozy")}
        actionLabel={t("common.seeAll")}
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel) => (
          <Card
            key={hotel.id}
            className="group cursor-pointer overflow-hidden transition hover:shadow-lg"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={hotel.imageUrl}
                alt={hotel.name}
                className="h-full w-full object-cover transition group-hover:scale-105"
              />
              {/* Discount Badge */}
              {hotel.discount && (
                <div className="absolute right-3 top-3 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-md">
                  {t("homepage.save")} {hotel.discount}%
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-zinc-900">{hotel.name}</h3>
              <p className="mt-1 text-sm text-zinc-600">
                {hotel.location}, {hotel.city}
              </p>

              {/* Rating & Reviews */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-[#0194F3] px-2 py-1 text-xs font-semibold text-white">
                  {hotel.rating.toFixed(1)}
                </div>
                <span className="text-sm text-zinc-600">
                  {hotel.reviewCount.toLocaleString()} reviews
                </span>
              </div>

              {/* Price */}
              <div className="mt-3">
                {hotel.originalPrice && (
                  <div className="text-xs text-zinc-400 line-through">
                    {hotel.currency} {hotel.originalPrice.toLocaleString()}
                  </div>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-orange-500">
                    {hotel.currency} {hotel.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-zinc-600">{t("homepage.perNight")}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
