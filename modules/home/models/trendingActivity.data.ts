export type ActivityCategory = "Attraction" | "Tour" | "Playground" | "Beauty and Spa";

export interface TrendingActivity {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  rating: number;
  reviewCount: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  category: ActivityCategory;
}

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  "Attraction",
  "Tour",
  "Playground",
  "Beauty and Spa",
];

export const TRENDING_ACTIVITIES: TrendingActivity[] = [
  // Attraction
  {
    id: "act-1",
    title: "OPI Water Fun ticket",
    location: "Plaju",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-safari-marine-park_2560.webp",
    rating: 9.0,
    reviewCount: "4.1k",
    originalPrice: 50000,
    discountedPrice: 33000,
    discountPercent: 35,
    category: "Attraction",
  },
  {
    id: "act-2",
    title: "Dufan Ancol Tickets",
    location: "Ancol",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-bird-park_2560.webp",
    rating: 9.2,
    reviewCount: "22.8k",
    originalPrice: 400000,
    discountedPrice: 390000,
    discountPercent: 20,
    category: "Attraction",
  },
  {
    id: "act-3",
    title: "Ancol Entrance Gate Tickets",
    location: "Ancol",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-waterbom-bali_2560.webp",
    rating: 9.4,
    reviewCount: "35.2k",
    originalPrice: 35000,
    discountedPrice: 28220,
    discountPercent: 20,
    category: "Attraction",
  },
  {
    id: "act-4",
    title: "Trans Snow World Makassar",
    location: "Tamalate",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-zoo_2560.webp",
    rating: 9.2,
    reviewCount: "830",
    originalPrice: 225000,
    discountedPrice: 116980,
    discountPercent: 48,
    category: "Attraction",
  },
  {
    id: "act-5",
    title: "Jungle Land Adventure Theme Park",
    location: "Bogor",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-treetop_2560.webp",
    rating: 8.8,
    reviewCount: "15.3k",
    originalPrice: 180000,
    discountedPrice: 135000,
    discountPercent: 25,
    category: "Attraction",
  },
  // Tour
  {
    id: "tour-1",
    title: "Bali Full Day Tour with Lunch",
    location: "Bali",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-bird-park_2560.webp",
    rating: 9.5,
    reviewCount: "2.1k",
    originalPrice: 850000,
    discountedPrice: 680000,
    discountPercent: 20,
    category: "Tour",
  },
  {
    id: "tour-2",
    title: "Yogyakarta Temple Tour",
    location: "Yogyakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-safari-marine-park_2560.webp",
    rating: 9.3,
    reviewCount: "1.8k",
    originalPrice: 450000,
    discountedPrice: 360000,
    discountPercent: 20,
    category: "Tour",
  },
  {
    id: "tour-3",
    title: "Bandung City Tour",
    location: "Bandung",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-waterbom-bali_2560.webp",
    rating: 9.1,
    reviewCount: "980",
    originalPrice: 350000,
    discountedPrice: 280000,
    discountPercent: 20,
    category: "Tour",
  },
  {
    id: "tour-4",
    title: "Labuan Bajo Komodo Tour",
    location: "Labuan Bajo",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-zoo_2560.webp",
    rating: 9.6,
    reviewCount: "3.2k",
    originalPrice: 1500000,
    discountedPrice: 1200000,
    discountPercent: 20,
    category: "Tour",
  },
  // Playground
  {
    id: "play-1",
    title: "Kidzania Jakarta",
    location: "Jakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-treetop_2560.webp",
    rating: 9.0,
    reviewCount: "8.5k",
    originalPrice: 250000,
    discountedPrice: 200000,
    discountPercent: 20,
    category: "Playground",
  },
  {
    id: "play-2",
    title: "Timezone Games",
    location: "Jakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-bird-park_2560.webp",
    rating: 8.7,
    reviewCount: "5.2k",
    originalPrice: 100000,
    discountedPrice: 75000,
    discountPercent: 25,
    category: "Playground",
  },
  {
    id: "play-3",
    title: "Fun World Playground",
    location: "Surabaya",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-safari-marine-park_2560.webp",
    rating: 8.9,
    reviewCount: "3.1k",
    originalPrice: 150000,
    discountedPrice: 120000,
    discountPercent: 20,
    category: "Playground",
  },
  {
    id: "play-4",
    title: "Amazone Indoor Playground",
    location: "Bandung",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-waterbom-bali_2560.webp",
    rating: 8.5,
    reviewCount: "1.9k",
    originalPrice: 120000,
    discountedPrice: 96000,
    discountPercent: 20,
    category: "Playground",
  },
  // Beauty and Spa
  {
    id: "spa-1",
    title: "Bali Spa & Massage",
    location: "Bali",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-zoo_2560.webp",
    rating: 9.4,
    reviewCount: "6.8k",
    originalPrice: 450000,
    discountedPrice: 315000,
    discountPercent: 30,
    category: "Beauty and Spa",
  },
  {
    id: "spa-2",
    title: "Martha Tilaar Spa",
    location: "Jakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-treetop_2560.webp",
    rating: 9.2,
    reviewCount: "4.2k",
    originalPrice: 380000,
    discountedPrice: 285000,
    discountPercent: 25,
    category: "Beauty and Spa",
  },
  {
    id: "spa-3",
    title: "Taman Sari Royal Heritage Spa",
    location: "Yogyakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-bird-park_2560.webp",
    rating: 9.5,
    reviewCount: "2.9k",
    originalPrice: 500000,
    discountedPrice: 375000,
    discountPercent: 25,
    category: "Beauty and Spa",
  },
  {
    id: "spa-4",
    title: "Jiva Spa Hyatt",
    location: "Jakarta",
    imageUrl: "https://ik.imagekit.io/tvlk/xpe-asset/AyJ40ZAo1DOyPyKLZ9c3RGQHTP2oT4ZXW05xjHbjWg5BIxMbzLWlF3CcS7E7bwCZaBm3M2E3lxR1CDlh_xpe-activity_attraction-bali-safari-marine-park_2560.webp",
    rating: 9.3,
    reviewCount: "1.5k",
    originalPrice: 750000,
    discountedPrice: 525000,
    discountPercent: 30,
    category: "Beauty and Spa",
  },
];

export function getActivitiesByCategory(category: ActivityCategory): TrendingActivity[] {
  return TRENDING_ACTIVITIES.filter((activity) => activity.category === category);
}

export function formatActivityPrice(price: number): string {
  return `Rp ${price.toLocaleString("id-ID")}`;
}
