import { useGetHomeQuery } from "@/modules/home/services/home.api";
import { useMswReady } from "@/shared/providers/MswProvider";

/**
 * Convert error object jadi string yang readable
 * Nge-handle berbagai format error dari RTK Query
 */
function toErrorMessage(err: unknown): string {
  if (!err) return "Error tidak diketahui";

  // RTK Query bisa return FetchBaseQueryError atau SerializedError
  if (typeof err === "object" && err !== null) {
    const maybeAny = err as any;
    if (typeof maybeAny?.error === "string") return maybeAny.error;
    if (typeof maybeAny?.status === "number") return `Request gagal (${maybeAny.status})`;
    if (typeof maybeAny?.message === "string") return maybeAny.message;
  }

  if (typeof err === "string") return err;
  return "Gagal memuat data";
}

/**
 * Custom hook buat fetch data homepage
 * Return semua data yang dibutuhin di homepage (deals, hotels, destinations, dll)
 */
export function useHomeData() {
  const mswReady = useMswReady();
  const { data, isLoading, isFetching, isError, error, refetch } = useGetHomeQuery(undefined, {
    skip: !mswReady, // Skip query sampai MSW ready
  });

  return {
    // Data dari API, kalo belum ada return array kosong
    deals: data?.deals ?? [],
    hotels: data?.hotels ?? [],
    destinations: data?.destinations ?? [],
    articles: data?.articles ?? [],
    activities: data?.activities ?? [],

    // Loading states 
    isLoading,
    isFetching,

    // Error handling
    error: isError ? toErrorMessage(error) : null,
    refetch,
  };
}
