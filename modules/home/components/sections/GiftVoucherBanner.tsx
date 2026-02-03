"use client";

import Image from "next/image";
import Link from "next/link";

export function GiftVoucherBanner() {
  return (
    <section className="w-full px-3">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-[#1A1A1A]">
          Temukan Gift Voucher dikemasan
        </h2>
        <p className="mt-3 text-base text-[#8f8f8f]">Disponsori oleh Goodtime</p>
      </div>

      {/* Banner */}
      <Link
        href="/promo/goodtime"
        className="block overflow-hidden transition-shadow hover:shadow-md"
      >
        <div className="relative aspect-16/5 w-full max-h-[300px] p-3 rounded-t-md mt-4">
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2026/01/21/1768974481704-9f9ae4b2599cc3ad384c5ac2c3fdb684.png?tr=dpr-2,q-75,w-1280"
            alt="Temukan Gift Voucher dikemasan - Goodtime Promo"
            fill
          />
        </div>
      </Link>
    </section>
  );
}
