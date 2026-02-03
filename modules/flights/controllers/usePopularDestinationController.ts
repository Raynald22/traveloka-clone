import { useEffect, useState } from "react";
import { useGetHotelsQuery } from "../services/flight.service";

function toErrorMessage(err: unknown): string {
  if (!err) return "Unknown error";

  // RTK Query error shapes: FetchBaseQueryError | SerializedError
  if (typeof err === "object" && err !== null) {
    const maybeAny = err as any;
    if (typeof maybeAny?.error === "string") return maybeAny.error;
    if (typeof maybeAny?.status === "number")
      return `Request failed (${maybeAny.status})`;
    if (typeof maybeAny?.message === "string") return maybeAny.message;
  }

  if (typeof err === "string") return err;
  return "Failed to load data";
}

export function usePopularDestinationController() {
  const [activeCity, setActiveCity] = useState<string>("Jakarta");
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetHotelsQuery(activeCity);
  

  const cities: string[] = [
    "Jakarta",
    "Bali",
    "Surabaya",
    "Palembang",
    "Bandung",
    "Medan",
    "Batam",
    "Makassar",
    "Yogyakarta",
    "Balikpapan",
    "Kuala Lumpur",
  ];

  const cardWidth = 280;
  const cardGap = 16;
  const numberCardVisible = 4;

  return {
    data: data?.data ?? [],

    //state
    activeCity,

    //setState
    setActiveCity,

    // Loading states
    isLoading,
    isFetching,

    // Error handling
    error: isError ? toErrorMessage(error) : null,
    refetch,

    //variables
    cities,
    cardWidth,
    cardGap,
    numberCardVisible,
  };
}
