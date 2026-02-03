// Popular Routes
export interface BusRoute {
  destination: string;
  slug: string;
  price: number;
}

export interface PopularBusRoute {
  id: string;
  from: string;
  fromSlug: string;
  image: string;
  routes: BusRoute[];
}

// Popular Destinations
export interface PopularDestination {
  id: string;
  city: string;
  slug: string;
  image: string;
}

// Hero Banner
export interface PromoBanner {
  id: string;
  imageUrl: string;
  alt: string;
  href?: string;
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
}

export interface HeroBannerResponse {
  data: PromoBanner[];
}

// Coupon
export interface BusCoupon {
  id: string;
  title: string;
  description: string;
  code: string;
  tag: string;
  tagColor: "yellow" | "blue";
}

// Bus Terminal
export interface BusTerminal {
  id: string;
  code: string;
  name: string;
  city: string;
  province: string;
  type: "CITY_GENERAL" | "TERMINAL";
  description?: string;
}

// FAQ
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// API Response types
export interface PopularRoutesResponse {
  data: PopularBusRoute[];
}

export interface PopularDestinationsResponse {
  data: PopularDestination[];
}

export interface CouponsResponse {
  data: BusCoupon[];
}

export interface BusTerminalsResponse {
  data: BusTerminal[];
}

export interface FAQResponse {
  data: FAQItem[];
}
