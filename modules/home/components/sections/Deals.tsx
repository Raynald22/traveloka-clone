'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { DealCard, type DealCardProps } from './ui/DealCard';
import { FEATURED_DEALS, DEAL_CATEGORIES, type DealCategory } from '../../models/deals.data';
import type { Deal as ApiDeal } from '../../services/home.api';

// Adapter to convert API Deal to DealCard props
const adaptApiDealToDealCard = (apiDeal: ApiDeal): Omit<DealCardProps, 'onBookNow'> => ({
  id: apiDeal.id,
  image: apiDeal.imageUrl,
  title: apiDeal.title,
  location: undefined,
  category: 'Deal',
  discount: apiDeal.discount || 0,
  originalPrice: apiDeal.originalPrice || apiDeal.price,
  discountedPrice: apiDeal.price,
  currency: apiDeal.currency,
});

export interface DealsProps {
  deals?: ApiDeal[];
  isLoading?: boolean;
}

export function Deals({ deals, isLoading = false }: DealsProps) {
  const [selectedCategory, setSelectedCategory] = useState<DealCategory>('All Deals');
  const t = useTranslations();

  // Use API deals if provided, otherwise use fallback constants
  const dealsToDisplay = deals && deals.length > 0
    ? deals.map(adaptApiDealToDealCard)
    : FEATURED_DEALS;

  const filteredDeals = selectedCategory === 'All Deals'
    ? dealsToDisplay
    : dealsToDisplay.filter((deal) => {
        const categoryMap: Record<string, string> = {
          'Hotels': 'Hotel',
          'Flights': 'Flight',
          'Tours': 'Tour',
          'Activities': 'Activity',
        };
        return deal.category === categoryMap[selectedCategory];
      });

  const handleBookNow = (dealId: string) => {
    console.log('Booking deal:', dealId);
  };

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-zinc-900">{t("homepage.todaysDeals")}</h2>
          <p className="mt-1 text-sm text-zinc-600">
            {t("homepage.todaysDealsDesc")}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse overflow-hidden rounded-2xl border border-zinc-200"
            >
              <div className="aspect-[4/3] bg-zinc-200" />
              <div className="p-4">
                <div className="mb-2 h-4 w-20 rounded bg-zinc-200" />
                <div className="mb-3 h-5 w-full rounded bg-zinc-200" />
                <div className="mb-3 h-6 w-32 rounded bg-zinc-200" />
                <div className="h-10 w-full rounded bg-zinc-200" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">{t("homepage.todaysDeals")}</h2>
          <p className="mt-1 text-sm text-zinc-600">
            {t("homepage.todaysDealsDesc")}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {DEAL_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Deals Grid */}
      {filteredDeals.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDeals.map((deal) => (
            <DealCard
              key={deal.id}
              {...deal}
              onBookNow={() => handleBookNow(deal.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50">
          <div className="text-center">
            <p className="text-lg font-medium text-zinc-900">{t("homepage.noDeals")}</p>
            <p className="mt-1 text-sm text-zinc-600">
              {t("homepage.tryDifferent")}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
