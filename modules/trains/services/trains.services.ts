import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { PopularStationResponse, PopularTrainsResponse, StationResponse, TrainResponse } from "../models/train.types";


const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const trainsApi = createApi({
  reducerPath: "trainsApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    getTrainsResult: builder.query<TrainResponse, void>({
      query: () => "/trains/getTrainsResult",
    }),
    getStations: builder.query<StationResponse, void>({
      query: () => "/trains/getStations",
    }),
    getPopularStations: builder.query<PopularStationResponse, void>({
      query: () => "/trains/popularStations",
    }),
    getPopularTrains: builder.query<PopularTrainsResponse, void>({
      query: () => "/trains/popularTrains",
    }),
  }),
})

export const {
  useGetTrainsResultQuery,
  useGetStationsQuery,
  useGetPopularStationsQuery,
  useGetPopularTrainsQuery,
} = trainsApi;
