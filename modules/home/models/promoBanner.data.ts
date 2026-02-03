import type { PromoBanner } from "./home.types";

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: "1",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/01/16/1734332877054-7f2b5c8e3d1a2b4c5d6e7f8a9b0c1d2e.png?tr=dpr-2,h-200,q-75,w-1200",
    alt: "Year End Sale - Last Minute Deals mulai Rp30rb + Instant Cashback s.d. Rp1,5jt",
    href: "/promo/year-end-sale",
    startDate: "2026-01-01T00:00:00.000Z",
    endDate: "2026-01-01T23:59:59.999Z",
  },
  {
    id: "2",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/01/20/1737344521897-a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6.png?tr=dpr-2,h-200,q-75,w-1200",
    alt: "Promo Imlek - Diskon hingga 50% untuk Hotel & Penerbangan",
    href: "/promo/imlek",
    startDate: "2026-03-20T00:00:00.000Z",
    endDate: "2026-04-15T23:59:59.999Z",
  },
  {
    id: "3",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/02/01/1738425632108-b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7.png?tr=dpr-2,h-200,q-75,w-1200",
    alt: "Valentine Special - Romantic Getaway mulai Rp599rb",
    href: "/promo/valentine",
    startDate: "2026-02-014T00:00:00.000Z",
    endDate: "2026-02-14T23:59:59.999Z",
  },
  {
    id: "4",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/19/1768794423716-64b6c0010d0d3b5832581159e05262b7.png?tr=q-75,w-1280",
    alt: "Ramadhan Promo - Mudik Hemat dengan Diskon s.d. 40%",
    href: "/promo/ramadhan",
    startDate: "2026-01-20T00:00:00.000Z",
    endDate: "2026-02-10T23:59:59.999Z",
  },
];

/**
 * Filter banners yang sedang aktif berdasarkan tanggal
 */
export function getActiveBanners(banners: PromoBanner[]): PromoBanner[] {
  const now = new Date();

  return banners.filter((banner) => {
    const start = new Date(banner.startDate);
    const end = new Date(banner.endDate);
    return now >= start && now <= end;
  });
}
