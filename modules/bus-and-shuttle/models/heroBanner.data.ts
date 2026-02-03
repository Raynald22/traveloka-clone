import type { PromoBanner } from "./bus.types";

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: "1",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/05/15/1747304766880-ab96e8b8d371f04698897a8f3a27462d.png?tr=dpr-2,h-230,q-75,w-476",
    alt: "Easy Reschedule untuk Tiket Bus & Travel",
    startDate: "2026-01-15T00:00:00.000Z",
    endDate: "2026-01-30T23:59:59.999Z",
  },
  {
    id: "2",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/06/19/1750306353696-d60e217e45696193438c35f211142aea.png?tr=dpr-2,h-230,q-75,w-476",
    alt: "Apa pun tujuan perjalananmu pesan di Traveloka",
    startDate: "2026-01-10T00:00:00.000Z",
    endDate: "2026-01-30T23:59:59.999Z",
  },
  {
    id: "3",
    imageUrl:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/19/1768833315788-fe5fccb55c6d4c2fdf406a13ae2c7ebd.jpeg?tr=dpr-2,h-230,q-75,w-476",
    alt: "Ramadhan Full Promo",
    startDate: "2026-01-20T00:00:00.000Z",
    endDate: "2026-02-10T23:59:59.999Z",
  },
];

/**
 * Filter banners that are currently active based on date
 */
export function getActiveBanners(banners: PromoBanner[]): PromoBanner[] {
  const now = new Date();

  return banners.filter((banner) => {
    const start = new Date(banner.startDate);
    const end = new Date(banner.endDate);
    return now >= start && now <= end;
  });
}
