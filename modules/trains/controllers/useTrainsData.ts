import { useGetTrainsQuery } from "../services/trains.services";

function toErrorMessage(err: unknown): string {
  if (!err) return 'Unknown error';

  // RTK Query error shapes: FetchBaseQueryError | SerializedError
  if (typeof err === 'object' && err !== null) {
    const maybeAny = err as any;
    if (typeof maybeAny?.error === 'string') return maybeAny.error;
    if (typeof maybeAny?.status === 'number') return `Request failed (${maybeAny.status})`;
    if (typeof maybeAny?.message === 'string') return maybeAny.message;
  }

  if (typeof err === 'string') return err;
  return 'Failed to load data';
}

export function useTrainsData() {
      const { data, isLoading, isFetching, isError, error, refetch } = useGetTrainsQuery();

      return {
        // Data
        trains: data?.trains ?? [],
        faqs: data?.faqs ?? [],
        destinations: data?.destinations ?? [],
        popularTrains: data?.popularTrains ?? [],
        popularStations: data?.popularStations ?? [],

        // Loading states
        isLoading,
        isFetching,

        // Error handling
        error: isError ? toErrorMessage(error) : null,
        refetch,
      }


}