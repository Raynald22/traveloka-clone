export interface JRPassProduct {
  id: string;
  image: string;
  title: string;
  displayTitle: string;
  location: string;
  locationColor: "red" | "blue" | "green";
  badges: string[];
  deliveryLocation?: string;
  rating: number;
  reviewCount: number;
  originalPrice: number;
  discountedPrice: number;
}

export const REGIONAL_JR_PASSES: JRPassProduct[] = [
  {
    id: "jr-hokuriku-arch",
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&q=80",
    title: "(Indonesia Delivery Only) JR Hokuriku Arch Pass",
    displayTitle: "JR Hokuriku\nArch Pass",
    location: "Suginami",
    locationColor: "red",
    badges: ["DELIVERY"],
    deliveryLocation: "Indonesia",
    rating: 9.4,
    reviewCount: 48,
    originalPrice: 3194296,
    discountedPrice: 3061200,
  },
  {
    id: "jr-east-tohoku",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&q=80",
    title: "JR EAST PASS (Tohoku Area) E-Ticket",
    displayTitle: "JR EAST PASS\n(Tohoku area)",
    location: "Chiyoda",
    locationColor: "red",
    badges: [],
    rating: 9.6,
    reviewCount: 44,
    originalPrice: 3191077,
    discountedPrice: 3191077,
  },
  {
    id: "jr-east-nagano",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80",
    title: "JR EAST PASS (Nagano, Niigata area) E-Ticket",
    displayTitle: "JR EAST PASS\n(Nagano, Niigata area)",
    location: "Chiyoda",
    locationColor: "red",
    badges: [],
    rating: 9.3,
    reviewCount: 3,
    originalPrice: 2871970,
    discountedPrice: 2871970,
  },
  {
    id: "nozomi-shinkansen",
    image: "https://images.unsplash.com/photo-1624601573012-efb68931cc8f?w=400&q=80",
    title: "Nozomi Shinkansen (Tokyo ⇌ Shin Osaka) Ticket",
    displayTitle: "Nozomi Shinkansen\nTokyo ⇌ Shin Osaka",
    location: "Chiyoda",
    locationColor: "red",
    badges: [],
    rating: 9.2,
    reviewCount: 43,
    originalPrice: 1669000,
    discountedPrice: 1668670,
  },
];

export const NATIONWIDE_JR_PASSES: JRPassProduct[] = [
  {
    id: "jr-pass-nationwide",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&q=80",
    title: "(Pick-Up/Delivery) JR Pass Nationwide",
    displayTitle: "JR Pass\nNationwide",
    location: "Suginami",
    locationColor: "red",
    badges: ["PICK-UP/DELIVERY"],
    deliveryLocation: "Jakarta/Tangerang (BSD)/Bandung/\nSurabaya/Medan/Bali",
    rating: 9.8,
    reviewCount: 185,
    originalPrice: 5355000,
    discountedPrice: 5273870,
  },
];

export const OTHER_TRAIN_OPTIONS: JRPassProduct[] = [
  {
    id: "tokyo-subway",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
    title: "Tokyo Subway Tickets",
    displayTitle: "Tokyo Subway\nTickets",
    location: "Shibayama-machi",
    locationColor: "red",
    badges: [],
    rating: 9.3,
    reviewCount: 424,
    originalPrice: 85147,
    discountedPrice: 85147,
  },
  {
    id: "nankai-rapit",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400&q=80",
    title: "Nankai Rapit Airport Express Train",
    displayTitle: "Nankai Rapit\nAirport Express Train",
    location: "Tajiri-cho",
    locationColor: "blue",
    badges: [],
    rating: 9.3,
    reviewCount: 62,
    originalPrice: 143598,
    discountedPrice: 143598,
  },
  {
    id: "keisei-skyliner",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80",
    title: "Keisei Skyliner Ticket (Narita Airport ⇔ Central Tokyo)",
    displayTitle: "Keisei Skyliner Ticket\n(Narita Airport ⇔ Central Tokyo)",
    location: "Shibayama-machi",
    locationColor: "red",
    badges: [],
    rating: 9.4,
    reviewCount: 279,
    originalPrice: 245690,
    discountedPrice: 245690,
  },
];

export const POPULAR_JR_PASSES: JRPassProduct[] = [
  {
    id: "jr-pass-popular-1",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&q=80",
    title: "(Pick-Up/Delivery) JR Pass Nationwide",
    displayTitle: "JR Pass\nNationwide",
    location: "Suginami",
    locationColor: "red",
    badges: ["PICK-UP/DELIVERY"],
    deliveryLocation: "Jakarta/Tangerang (BSD)/Bandung/\nSurabaya/Medan/Bali",
    rating: 9.8,
    reviewCount: 185,
    originalPrice: 5355000,
    discountedPrice: 5273870,
  },
];

export const JR_PASS_BENEFITS = [
  "Ride within and between cities",
  "Unlimited use for multiple days",
  "Use at any time of day",
];

export const REGIONAL_FILTERS = [
  { key: "tokyo", label: "Tokyo" },
  { key: "kyoto", label: "Kyoto" },
  { key: "osaka", label: "Osaka" },
  { key: "others", label: "Others" },
];

export const DELIVERY_FILTERS = [
  { key: "pickup", label: "Pick-Up" },
  { key: "delivery", label: "Delivery" },
  { key: "all", label: "All Options" },
];
