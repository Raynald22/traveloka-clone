import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  HeroBannerResponse,
  HotelSearchResponse,
  HotelsResponse,
} from "@/modules/hotels/models/hotel.types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const hotelsApi = createApi({
  reducerPath: "hotelsApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    getHeroBanner: builder.query<HeroBannerResponse, void>({
      query: () => "/hotels/hero-banner",
    }),
    getFeaturedHotels: builder.query<HotelsResponse, void>({
      query: () => "/hotels/featuredDomInt",
    }),
    getHotelSearch: builder.query<HotelSearchResponse, void>({
      query: () => "/hotels/hotelSearch",
    }),
  }),
});

export const {
  useGetHeroBannerQuery,
  useGetFeaturedHotelsQuery,
  useGetHotelSearchQuery,
} = hotelsApi;
