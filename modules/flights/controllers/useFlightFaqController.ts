import { useState } from "react";
import { useGetFlightFaqQuery } from "../services/flight.service";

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

export function useFlightFaqController() {
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetFlightFaqQuery();

  const [activeIndex, setActiveIndex] = useState<number[]>([]);

  const handleToggle = (index: number) => {
    if (activeIndex.includes(index)) {
      const filerActive = activeIndex.filter((d) => d != index);
      setActiveIndex(filerActive);
    } else {
      setActiveIndex([...activeIndex, index]);
    }
  };

  return {
    //data
    data: data?.data ?? [],

    //state
    activeIndex,

    //setState
    setActiveIndex,

    // Loading states
    isLoading,
    isFetching,

    // Error handling
    error: isError ? toErrorMessage(error) : null,
    refetch,

    //function
    handleToggle,
  };
}
