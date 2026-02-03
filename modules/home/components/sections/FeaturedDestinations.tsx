'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/shared/components/SectionHeader';
import type { Destination } from '../../services/home.api';
import Image from 'next/image';
import Link from 'next/link';

interface FeaturedDestinationsProps {
  destinations: Destination[];
  isLoading?: boolean;
}

export function FeaturedDestinations({ destinations, isLoading }: FeaturedDestinationsProps) {
  const t = useTranslations();

  if (isLoading) {
    return (
      <section className="w-full px-3">
        <SectionHeader title={t("homepage.rediscover")} />
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="aspect-4/3 animate-pulse rounded-lg bg-zinc-200" />
          ))}
        </div>
      </section>
    );
  }

  if (!destinations || destinations.length === 0) {
    return null;
  }

  return (
    <section className="w-full px-3">
      <SectionHeader
        title={t("homepage.rediscover")}
        icon={
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2023/06/01/1685631988109-4e2f068146d14d35aa47c5e9e9add5ff.png?_src=imagekit&tr=dpr-2,q-40,h-24"
            alt="Rediscover amazing destinations"
            width={24}
            height={24}
          />
        }
      />
        <div className="mt-6.5 grid grid-cols-3 gap-5">
        {destinations.map((dest) => (
          <Link
            key={dest.id}
            href={`/hotels?country=${encodeURIComponent(dest.name)}`}
            className="group relative w-[384px] h-[209px] overflow-hidden rounded-md"
          >
            <Image
              src={dest.imageUrl}
              fill
              alt={dest.name}
              className="object-cover w-full"
            />
            {/* Text overlay at top-left */}
            <div className="absolute inset-0 p-6 my-2">
              <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                {dest.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-white drop-shadow-md">
                {dest.accommodationCount.toLocaleString()} {t("homepage.accommodations")}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
