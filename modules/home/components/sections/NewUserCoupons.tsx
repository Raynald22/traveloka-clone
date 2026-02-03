'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Icon } from '@/shared/components/Icon';
import { CouponCard } from '@/shared/components/CouponCard';
import { NEW_USER_COUPONS, type NewUserCoupon } from '../../models/coupons.data';
import Image from "next/image";

export interface NewUserCouponsProps {
  coupons?: NewUserCoupon[];
  isLoading?: boolean;
}

type ArrowState = { left: boolean; right: boolean };

export function NewUserCoupons({ coupons, isLoading = false }: NewUserCouponsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<ArrowState>({ left: false, right: false });
  const t = useTranslations();

  const giftIcon = "https://ik.imagekit.io/tvlk/image/imageResource/2024/09/04/1725447475210-6886260457851a5434e89e2220fa78e7.png?_src=imagekit&tr=q-40,h-24"

  const couponsToDisplay = useMemo(
    () => (coupons && coupons.length > 0 ? coupons : NEW_USER_COUPONS),
    [coupons]
  );

  const computeArrows = () => {
    const el = scrollRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const t = 8;

    setArrows({
      left: el.scrollLeft > t,
      right: el.scrollLeft < max - t,
    });
  };

  useLayoutEffect(() => {
    computeArrows();

    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => computeArrows();
    el.addEventListener('scroll', onScroll, { passive: true });

    const ro = new ResizeObserver(() => computeArrows());
    ro.observe(el);

    // re-check after first paint (fonts/images/layout settle)
    const raf = requestAnimationFrame(() => computeArrows());

    return () => {
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [couponsToDisplay.length]);

  const scrollByCard = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    const amount = 416; // 400 + 16 gap
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  if (isLoading) return null;

  return (
    <section className="w-full px-2.5">
      {/* Header */}
      <div className="mb-6">
        <h2 className="mb-2 flex items-center gap-2 text-[24px] font-bold" style={{ color: 'rgb(7, 62, 104)' }}>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-blue-600 mr-2">
            <Image
              src={giftIcon}
              alt="New User Coupons"
              width={23}
              height={24}
             />
          </span>
          {t("homepage.newUserCoupons")}
        </h2>
        <p className="text-base font-medium text-[#073e68]">{t("homepage.newUserCouponsDesc")}</p>
      </div>

      <div className="relative">
        {/* fade overlays (z lower than arrows) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-10 bg-gradient-to-l from-white to-transparent" />

        {/* Left Arrow */}
        {arrows.left && (
          <button
            type="button"
            onClick={() => scrollByCard('left')}
            aria-label="Scroll left"
            className="absolute left-0 top-1/2 z-[3] -translate-x-4 -translate-y-1/2 rounded-full bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-zinc-200 transition hover:bg-zinc-50"
          >
            <Icon name="chevronLeft" className="h-6 w-6 text-zinc-700" />
          </button>
        )}

        {/* Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            scrollSnapType: 'x mandatory',
          }}
        >
          {couponsToDisplay.map(({ id, ...couponProps }) => (
            <div key={id} className="shrink-0" style={{ scrollSnapAlign: 'start' }}>
              <CouponCard {...couponProps} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        {arrows.right && (
          <button
            type="button"
            onClick={() => scrollByCard('right')}
            aria-label="Scroll right"
            className="absolute right-0 top-1/2 z-[3] translate-x-4 -translate-y-1/2 rounded-full bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-zinc-200 transition hover:bg-zinc-50"
          >
            <Icon name="chevronRight" className="h-6 w-6 text-zinc-700" />
          </button>
        )}
      </div>
    </section>
  );
}
