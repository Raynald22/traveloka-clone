"use client";

import { useCallback, useState } from "react";
import type { TripType } from "../models/trip.types"; 

export function usePromoFlightsController() {
    const [tripType, setTripType] = useState<TripType>("ONEWAY");

    const selectTripType = useCallback((t: TripType) => setTripType(t), []);

    return { tripType, selectTripType };
}
