import { useMswReady } from "@/shared/providers/MswProvider";
import { useGetFeaturedHotelsQuery } from "../services/hotels.service";

function toErrorMessage(err: unknown): string {
  if (!err) return "Unknown error";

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

export function useHotelsData() {
  const mswReady = useMswReady();
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetFeaturedHotelsQuery(undefined, {
      skip: !mswReady, // Skip query sampai MSW ready
    });

  return {
    domestic: data?.domestic ?? [],
    international: data?.international ?? [],
    recommendation: data?.recommendedHotels ?? [],
    isLoading,
    isFetching,
    error: isError ? toErrorMessage(error) : null,
    refetch,
  };
}