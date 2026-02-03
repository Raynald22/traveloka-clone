import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { FlightPromo } from "../models/flightPromo.types";
import { Coupon } from "../models/coupon.types";

export type defaultResponseArray<Object> = {
  data: Object[];
};

export type FlightSearchResponse = {
  code: string;
  areaDisplay: Object;
  countryDisplay: Object;
  airportDisplay: Object;
};

export type FlightArticleResponse = {
  id: string;
  title: string;
  description: string;
  readTime: string;
  imageUrl: string;
};

export type CheapFlights = {
  route: string;
  date: string;
  price: string;
};

export type CheapFlightsResponse = {
  country: string;
  flights: CheapFlights[];
  imageUrl: string;
};

export type FaqResponse = {
  id: string;
  question: string;
  answer: string;
};

export const flightApi = createApi({
  reducerPath: "flightApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  endpoints: (builder) => ({
    getFlight: builder.query<FlightSearchResponse, void>({
      query: () => "/flights/get",
    }),

    getHotels: builder.query<any, string>({
      query: (city) => ({
        url: "/hotels/get",
        params: { location: city },
      }),
    }),

    getFlightPromo: builder.query<
      FlightPromo,
      { routeType: string; domestic: boolean }
    >({
      query: ({ routeType, domestic }) => ({
        url: "/flights/promo-flight",
        params: { routeType, domestic },
      }),
    }),

    getFlightArticles: builder.query<
      defaultResponseArray<FlightArticleResponse>,
      void
    >({
      query: () => "/flights/get-articles",
    }),

    getCheapFlights: builder.query<
      defaultResponseArray<CheapFlightsResponse>,
      void
    >({
      query: () => "/flights/get-cheap-flight",
    }),

    getFlightCoupons: builder.query<defaultResponseArray<Coupon>, void>({
      query: () => "/flights/get-coupon",
    }),

    getFlightFaq: builder.query<defaultResponseArray<FaqResponse>, void>({
      query: () => "/flights/get-faq",
    }),
  }),
});

export const {
  useGetFlightQuery,
  useGetHotelsQuery,
  useGetFlightPromoQuery,
  useGetFlightArticlesQuery,
  useGetCheapFlightsQuery,
  useGetFlightCouponsQuery,
  useGetFlightFaqQuery,
} = flightApi;
