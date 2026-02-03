"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { useGetPromoBannerQuery } from "../../services/home.api";
import { Icon } from "@/shared/components/Icon";
import { useMswReady } from "@/shared/providers/MswProvider";

export function PromoBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const mswReady = useMswReady();
  const { data, isLoading } = useGetPromoBannerQuery(undefined, {
    skip: !mswReady,
  });

  // Sort banners by startDate (newest first)
  const banners = useMemo(() => {
    const items = data?.data ?? [];
    return [...items].sort(
      (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );
  }, [data?.data]);

  const hasBanners = banners.length > 0;

  const onPrev = () => {
    if (hasBanners && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const onNext = () => {
    if (hasBanners && currentIndex < banners.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <section className="w-full">
        <div className="aspect-1280/320 w-full animate-pulse rounded-2xl border border-zinc-200 bg-zinc-200" />
      </section>
    );
  }

  // No active banners
  if (!hasBanners) {
    return null;
  }

  const currentBanner = banners[currentIndex];

  return (
    <section className="w-full h-full mt-12">
      <div className="relative px-5 -ml-1">
        {/* Banner Image */}
        <a
          href={currentBanner.href || "#"}
          className="block overflow-hidden rounded-md shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="relative aspect-1280/320 w-full h-full">
            <Image
              src={currentBanner.imageUrl}
              alt={currentBanner.alt}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </a>
      </div>
    </section>
  );
}
