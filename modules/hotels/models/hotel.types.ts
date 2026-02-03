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

// Hotel Main Page Types
export type Rating = {
  score: number;
  stars: number;
  reviews: number;
};

export type Pricing = {
  original: number;
  discounted: number;
};

export type HotelMainPage = {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: Rating;
  currency: string;
  pricing: Pricing;
};

export type Destination = {
  id: string;
  city: string;
  country: string;
  hotels: HotelMainPage[];
};

export type RecommendedHotels = {
  id: string;
  country: string;
  hotel_count: number;
  imageUrl: string;
};

export type HotelsResponse = {
  domestic: Destination[];
  international: Destination[];
  recommendedHotels: RecommendedHotels[];
};

// Hotel Search Response Types
export interface RateDisplay {
  baseFare: MoneyAmount;
  fees: MoneyAmount;
  taxes: MoneyAmount;
  totalFare: MoneyAmount;
  numOfDecimalPoint: string;
}

export interface MoneyAmount {
  currency: string;
  amount: string;
  nullOrEmpty: boolean;
}

export interface HotelFeature {
  text: string;
  backgroundColor: string;
  textColor: string;
  icon: string | null;
  type: string;
}

export interface ReviewSummary {
  userRating: string;
  maxUserRating: string;
  numReviews: string;
  userRatingInfo: string;
  iconUrl: string | null;
  reviewProvider: string;
}

export interface PropertyTypeDisplay {
  iconUrl: string;
  backgroundColor: string;
  textColor: string;
}

export interface HotelInventorySummary {
  cheapestRateDisplay: RateDisplay;
  strikethroughRateDisplay: RateDisplay;
  finalPrice: {
    totalPriceRateDisplay: RateDisplay & {
      inclusiveFinalPrice: MoneyAmount;
      exclusiveFinalPrice: MoneyAmount;
    };
  };
  hasFreeCancellationRooms: boolean;
}

export interface PreferredPartnerDisplay {
  name: string | null;
  iconUrl: string | null;
  backgroundColor: string | null;
  backgroundImage: string | null;
  textColor: string | null;
  accomMembershipType: string | null;
}

export interface Hotel {
  id: string;
  name: string;
  displayName: string;
  region: string;
  starRating: string;
  latitude: string;
  longitude: string;
  lowRate: string;
  hotelFeatures: HotelFeature[];
  reviewSummary: {
    ugcReviewSummary: ReviewSummary;
  };
  imageUrl: string;
  imageUrls: string[];
  hotelSeoUrl: string;
  hotelInventorySummary: HotelInventorySummary;
  accomPropertyType: string;
  accomPropertyTypeDisplay: PropertyTypeDisplay;
  hotelPreferredPartnerDisplay: PreferredPartnerDisplay;
  showedFacilityTypes: string[];
}

export interface HotelEntry {
  displayType: string;
  contentType: string;
  data: Hotel;
}

export interface HotelSearchResponse {
  data: {
    searchId: string;
    numOfHotels: string;
    countryName: string;
    entries: HotelEntry[];
  };
}
