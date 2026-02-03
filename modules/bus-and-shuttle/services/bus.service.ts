import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  PopularRoutesResponse,
  PopularDestinationsResponse,
  HeroBannerResponse,
  CouponsResponse,
  BusTerminalsResponse,
  FAQResponse,
} from "../models/bus.types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const busApi = createApi({
  reducerPath: "busApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    getPopularRoutes: builder.query<PopularRoutesResponse, void>({
      query: () => "/bus/popular-routes",
    }),
    getPopularDestinations: builder.query<PopularDestinationsResponse, void>({
      query: () => "/bus/popular-destinations",
    }),
    getHeroBanner: builder.query<HeroBannerResponse, void>({
      query: () => "/bus/hero-banner",
    }),
    getCoupons: builder.query<CouponsResponse, void>({
      query: () => "/bus/coupons",
    }),
    getBusTerminals: builder.query<BusTerminalsResponse, string | void>({
      query: (search) => `/bus/terminals${search ? `?q=${search}` : ""}`,
    }),
    getFAQ: builder.query<FAQResponse, void>({
      query: () => "/bus/faq",
    }),
  }),
});

export const {
  useGetPopularRoutesQuery,
  useGetPopularDestinationsQuery,
  useGetHeroBannerQuery,
  useGetCouponsQuery,
  useGetBusTerminalsQuery,
  useGetFAQQuery,
} = busApi;
