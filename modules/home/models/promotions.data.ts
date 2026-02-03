import type { IconName } from "@/shared/components/Icon";
import type { PromotionCardProps } from "../components/sections/ui/PromotionCard";

export const PROMOTION_CATEGORIES = [
  "Flight",
  "Hotels",
  "Trains",
  "Bus & Travel",
  "Cars",
  "Things to Do",
] as const;

export type PromotionCategory = (typeof PROMOTION_CATEGORIES)[number];

// Helper buat mapping category ke icon
export function getCategoryIcon(category: PromotionCategory): IconName | null {
  const iconMap: Record<PromotionCategory, IconName> = {
    Flight: "flight",
    Hotels: "hotel",
    Trains: "train",
    "Bus & Travel": "bus",
    Cars: "car",
    "Things to Do": "location",
  };
  return iconMap[category] || null;
}

export const FEATURED_PROMOTIONS: Omit<PromotionCardProps, "className">[] = [
  // Flight promos
  {
    id: "f1",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/20/1768895984539-987a461d7d3c31d870c3cc772679f857.png?tr=q-75,w-427",
    title: "Wujudkan wishlist-mu bareng Japan Airlines",
    category: "Flight",
    link: "/promo/japan-airlines",
  },
  {
    id: "f2",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/21/1768986176294-1352260dcf7c76a38f063da78c85b36c.png?tr=q-75,w-427",
    title: "Terbang dengan Saudia Airlines",
    category: "Flight",
    link: "/promo/saudia",
  },
  {
    id: "f3",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/06/09/1749455421694-8694e7268d4101948ccb7f6662ebcc90.png?tr=q-75,w-427",
    title: "Rencana matang, dompet senang",
    category: "Flight",
    link: "/promo/sriwijaya",
  },
  {
    id: "f4",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/11/25/1764056193944-248766de54adc7013fedc43e31e08905.png?tr=q-75,w-427",
    title: "Garuda Indonesia Special Fare",
    category: "Flight",
    link: "/promo/garuda",
  },
  // Hotels promos
  {
    id: "h1",
    image: "https://ik.imagekit.io/tvlk/image/imageResource/2025/11/28/1764317891934-07ed75953401a7e4c814e35eb3d1bebc.png?tr=q-75,w-427",
    title: "Weekend Staycation Deals",
    category: "Hotels",
    link: "/promo/weekend-staycation",
  },
  // {
  //   id: "h2",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726846-hotel-bali-promo.png?tr=q-75,w-427",
  //   title: "Bali Hotels Sale",
  //   category: "Hotels",
  //   link: "/promo/bali-hotels",
  // },
  // {
  //   id: "h3",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726847-hotel-singapore-promo.png?tr=q-75,w-427",
  //   title: "Singapore Hotels Discount",
  //   category: "Hotels",
  //   link: "/promo/singapore-hotels",
  // },
  // // Trains promos
  // {
  //   id: "t1",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726848-kai-promo.png?tr=q-75,w-427",
  //   title: "Promo Tiket Kereta Api",
  //   category: "Trains",
  //   link: "/promo/kai",
  // },
  // {
  //   id: "t2",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726849-trains-mudik-promo.png?tr=q-75,w-427",
  //   title: "Mudik Hemat Naik Kereta",
  //   category: "Trains",
  //   link: "/promo/mudik-kereta",
  // },
  // // Bus & Travel promos
  // {
  //   id: "b1",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726850-bus-promo.png?tr=q-75,w-427",
  //   title: "Promo Bus & Travel",
  //   category: "Bus & Travel",
  //   link: "/promo/bus-travel",
  // },
  // {
  //   id: "b2",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726851-shuttle-promo.png?tr=q-75,w-427",
  //   title: "Shuttle Bandara Murah",
  //   category: "Bus & Travel",
  //   link: "/promo/shuttle-bandara",
  // },
  // // Cars promos
  // {
  //   id: "c1",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726852-car-rental-promo.png?tr=q-75,w-427",
  //   title: "Rental Mobil Hemat",
  //   category: "Cars",
  //   link: "/promo/car-rental",
  // },
  // // Things to Do promos
  // {
  //   id: "ttd1",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726853-activities-promo.png?tr=q-75,w-427",
  //   title: "Theme Park Tickets Sale",
  //   category: "Things to Do",
  //   link: "/promo/theme-park",
  // },
  // {
  //   id: "ttd2",
  //   image:
  //     "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/15/1768481726854-tour-promo.png?tr=q-75,w-427",
  //   title: "City Tour Packages",
  //   category: "Things to Do",
  //   link: "/promo/city-tour",
  // },
];
