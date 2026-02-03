import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { HomeResponse, PromoBannerResponse } from "../models/home.types";

// Re-export types biar backward compatible
export type { Deal, Destination, Hotel, Article, Activity, HomeResponse, PromoBanner, PromoBannerResponse } from "../models/home.types";

/**
 * RTK Query API buat homepage
 * Semua data homepage di-fetch dari satu endpoint
 */
export const homeApi = createApi({
    reducerPath: "homeApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "/api",
    }),
    endpoints: (builder) => ({
        // Query buat fetch semua data homepage
        getHome: builder.query<HomeResponse, void>({
            query: () => "/home",
        }),
        // Query buat fetch promo banners (berdasarkan tanggal aktif)
        getPromoBanner: builder.query<PromoBannerResponse, void>({
            query: () => "/home/promo-banner",
        }),
    }),
});

// Export hooks yang auto-generated dari RTK Query
export const { useGetHomeQuery, useGetPromoBannerQuery } = homeApi;
