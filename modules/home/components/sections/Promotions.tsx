'use client';

import { useState, useRef } from 'react';
import { Icon } from '@/shared/components/Icon';
import { PromotionCard, type PromotionCardProps } from './ui/PromotionCard';
import { FEATURED_PROMOTIONS, PROMOTION_CATEGORIES, type PromotionCategory, getCategoryIcon } from '../../models/promotions.data';
import Image from "next/image";
import Link from 'next/link';
export interface PromotionsProps {
  promotions?: Omit<PromotionCardProps, 'className'>[];
  isLoading?: boolean;
}

export function Promotions({ promotions, isLoading = false }: PromotionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<PromotionCategory>('Flight');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const promotionsToDisplay = promotions && promotions.length > 0
    ? promotions
    : FEATURED_PROMOTIONS;

  const filteredPromotions = promotionsToDisplay.filter((promo) => promo.category === selectedCategory);

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;

    const scrollAmount = 420; // card width + gap
    const newScrollLeft = direction === 'left'
      ? scrollRef.current.scrollLeft - scrollAmount
      : scrollRef.current.scrollLeft + scrollAmount;

    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    });
  };

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-6">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500">
              {/* <Icon name="ticket" className="h-3.5 w-3.5 text-white" /> */}
              <Image
              src="https://ik.imagekit.io/tvlk/image/imageResource/2023/05/31/1685509983611-a25f46a53c13da46a43bf8f542076cd2.png?_src=imagekit&tr=q-40,h-24"
              alt="Better deals in app - New user benefit up to Rp300k off"
              width={16}
              height={16}
              className="h-auto w-auto object-cover"
              priority
               />
            </span>
            Best deals for a price-less travel!
          </h2>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-10 w-28 shrink-0 animate-pulse rounded-xl bg-zinc-200" />
          ))}
        </div>

        <div className="flex gap-4 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="aspect-427/240 w-72 shrink-0 animate-pulse overflow-hidden rounded-xl bg-zinc-200 md:w-80"
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900">
          <span className="flex items-center justify-center">
           <Image
              src="https://ik.imagekit.io/tvlk/image/imageResource/2023/05/31/1685509983611-a25f46a53c13da46a43bf8f542076cd2.png?_src=imagekit&tr=q-40,h-24"
              alt="Better deals in app - New user benefit up to Rp300k off"
              width={16}
              height={16}
              className="h-auto w-auto object-cover"
              priority
               />
          </span>
          Best deals for a price-less travel!
        </h2>
      </div>

      {/* Category Filter */}
      <div className="mb-7 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {PROMOTION_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-bold transition-all ${
                isActive
                  ? ' bg-[#0194f3] text-white'
                  : 'border-none text-[#0194f3]'
              }`}
            >
              {/* {icon && <Icon name={icon} className="h-4 w-4" />} */}
              <div className='pr-2'></div>
              <span className=''>{category}</span>
            </button>
          );
        })}
      </div>

      {/* Promotions Carousel */}
      {filteredPromotions.length > 0 ? (
        <>
          <div className="relative">
            {/* Left Arrow */}
            {showLeftArrow && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-zinc-50"
                aria-label="Scroll left"
              >
                <Icon name="chevronLeft" className="h-6 w-6 text-zinc-700" />
              </button>
            )}

            {/* Carousel */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              onWheel={(e) => e.preventDefault()}
              onTouchMove={(e) => e.preventDefault()}
              className="flex gap-4 overflow-x-scroll scroll-smooth scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredPromotions.map((promo) => (
                <PromotionCard key={promo.id} {...promo} />
              ))}
            </div>

            {/* Right Arrow */}
            {showRightArrow && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-zinc-50"
                aria-label="Scroll right"
              >
                <Icon name="chevronRight" className="h-6 w-6 text-zinc-700" />
              </button>
            )}
          </div>

          {/* See All Promos Button */}
          <div className="mt-8 text-center">
            <Link
              href="/promos"
              className="inline-flex items-center gap-2 rounded-full text-[#0194f3] px-6 py-2.5 text-base font-bold transition-all hover:border-zinc-400 hover:bg-zinc-50"
            >
              See All Promos
              <Icon name="chevronRight" className="h-5 w-5" />
            </Link>
          </div>
        </>
      ) : (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50">
          <div className="text-center">
            <p className="text-lg font-medium text-zinc-900">No promotions found</p>
            <p className="mt-1 text-sm text-zinc-600">
              Try selecting a different category
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
