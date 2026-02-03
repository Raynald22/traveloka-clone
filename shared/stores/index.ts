import { configureStore } from "@reduxjs/toolkit";
import { homeApi } from "@/modules/home/services/home.api";
import { flightApi } from "@/modules/flights/services/flight.service";
import { hotelsApi } from "@/modules/hotels/services/hotels.service";
import { trainsApi } from "@/modules/trains/services/trains.services";
import { busApi } from "@/modules/bus-and-shuttle/services/bus.service";
import localeReducer from "./localeSlice";
import searchHotelReducer from "@/modules/hotels/store/searchHotelSlice";

/**
 * Redux store configuration
 * RTK Query API untuk data fetching, local state pake hooks
 */
export const store = configureStore({
    reducer: {
        // Local state reducers
        locale: localeReducer,
        searchHotel: searchHotelReducer,
        // RTK Query API reducers
        [homeApi.reducerPath]: homeApi.reducer,
        [hotelsApi.reducerPath]: hotelsApi.reducer,
        [flightApi.reducerPath]: flightApi.reducer,
        [trainsApi.reducerPath]: trainsApi.reducer,
        [busApi.reducerPath]: busApi.reducer,
    },

    // Middleware buat RTK Query (caching, invalidation, polling, etc)
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            homeApi.middleware,
            hotelsApi.middleware,
            flightApi.middleware,
            trainsApi.middleware,
            busApi.middleware,
        ),
    devTools: process.env.NODE_ENV !== "production",
});

// Export types buat typing hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;