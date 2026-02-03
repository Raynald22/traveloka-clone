"use client";

import Image from "next/image";

const PROMO_IMAGE_URL =
  "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/14/1768372208570-ba313b7537aa7dfd97e2db8e24c36438.jpeg?tr=dpr-2,q-75,w-1280";

// Promo visibility based on date range
const PROMO_START_DATE = "2026-01-20"; // Start date (YYYY-MM-DD)
const PROMO_END_DATE = "2026-02-10"; // End date (YYYY-MM-DD)

function isPromoVisible(): boolean {
  const now = new Date();
  const startDate = new Date(PROMO_START_DATE);
  const endDate = new Date(PROMO_END_DATE);

  // Set end date to end of day
  endDate.setHours(23, 59, 59, 999);

  return now >= startDate && now <= endDate;
}

export function BusPromoSection() {
  if (!isPromoVisible()) {
    return null;
  }

  return (
    <section className="mt-[90px] mb-11 w-[960px] mx-auto">
      <a
        href="/promo/ramadan-full-promo"
        className="block overflow-hidden rounded-lg"
      >
        <Image
          src={PROMO_IMAGE_URL}
          alt="Ramadan Full Promo - 20 Jan - 10 Feb"
          width={960}
          height={284}
          className="w-full h-auto object-cover"
          unoptimized
        />
      </a>
    </section>
  );
}
