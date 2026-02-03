'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/shared/components/Button';
import { FeatureCard } from './ui/FeatureCard';
import { AppStoreRating } from './ui/AppStoreRating';
import {
  WHY_TRAVELOKA_FEATURES,
  APP_STATS,
} from '../../models/features.data';

export function WhyTraveloka() {
  const t = useTranslations();

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="shrink-0 lg:max-w-xs">
            <h2 className="mb-8 text-3xl font-bold leading-tight text-zinc-900">
              {t("homepage.whyBook")}
            </h2>

            <div className="mb-6">
              <p className="text-2xl font-bold leading-tight text-zinc-900">
                {APP_STATS.downloads} {t("homepage.downloads")},
              </p>
              <p className="text-2xl font-bold leading-tight text-zinc-900">
                {APP_STATS.reviews} {t("homepage.reviews")}
              </p>
            </div>

            <div className="mb-7 flex flex-wrap gap-4">
              <AppStoreRating store="apple" rating={APP_STATS.appleRating} />
              <AppStoreRating store="google" rating={APP_STATS.googleRating} />
            </div>

            <Button
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
              onClick={() => window.open('https://apps.apple.com/us/app/traveloka-book-hotel-flight/id898244857', '_blank')}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span>{t("homepage.downloadApp")}</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </Button>
          </div>

          <div className="grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_TRAVELOKA_FEATURES.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
