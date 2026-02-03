// Type definitions untuk homepage API responses

// Deals dan promo
export type Deal = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  discount?: number;
  imageUrl: string;
  validUntil?: string;
};

// Destinasi wisata
export type Destination = {
  id: string;
  name: string;
  country: string;
  imageUrl: string;
  accommodationCount: number;
};

// Hotel info
export type Hotel = {
  id: string;
  name: string;
  city: string;
  location: string;
  price: number;
  originalPrice?: number;
  currency: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  discount?: number;
};

// Artikel dan blog
export type Article = {
  id: string;
  title: string;
  category: string;
  author?: string;
  readTime?: string;
  imageUrl: string;
  excerpt?: string;
};

// Aktivitas dan experience
export type Activity = {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  category: string;
  duration?: string;
};

// Promo Banner dengan tanggal aktif
export type PromoBanner = {
  id: string;
  imageUrl: string;
  alt: string;
  href?: string;
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
};

export type PromoBannerResponse = {
  data: PromoBanner[];
};

// Response dari API /home endpoint
export type HomeResponse = {
  deals: Deal[];
  destinations: Destination[];
  hotels: Hotel[];
  articles: Article[];
  activities: Activity[];
};
