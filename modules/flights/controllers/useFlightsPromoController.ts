"use client";

import { useCallback, useState } from "react";
import type { TripType } from "../models/trip.types";
import { useGetFlightPromoQuery } from "../services/flight.service";

export function useFlightsPromoController() {    
  const [tripType, setTripType] = useState<TripType>("DOMESTIC");
  const [routeType, setRouteType] = useState<string>("Sekali Jalan");

  const { data, isLoading, isFetching, isError, error, refetch } = useGetFlightPromoQuery({ routeType, domestic: tripType === "DOMESTIC" });

  const selectRouteType = useCallback((r: string) => setRouteType(r), []);

  return {
    //data
    data: data?.data ?? [],

    //state
    tripType,
    routeType,

    //setState
    setTripType,
    setRouteType,
    
    //function   
    selectRouteType,
  };
}
