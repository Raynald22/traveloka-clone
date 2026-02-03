// Generic Async Hook

import { useState, useCallback, useEffect, useRef } from 'react';
import { Result } from '@/shared/types';

export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

interface UseAsyncOptions {
  immediate?: boolean;
}

export function useAsync<T>(
  asyncFunction: () => Promise<Result<T>>,
  options: UseAsyncOptions = {}
): AsyncState<T> & { execute: () => Promise<void>; reset: () => void } {
  const { immediate = true } = options;

  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    isLoading: immediate,
    error: null,
  });

  // Store asyncFunction in ref to avoid recreating execute on every render
  const asyncFunctionRef = useRef(asyncFunction);

  // Update ref when asyncFunction changes
  useEffect(() => {
    asyncFunctionRef.current = asyncFunction;
  }, [asyncFunction]);

  const execute = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });

    try {
      const result = await asyncFunctionRef.current();

      if (result.success) {
        setState({ data: result.data, isLoading: false, error: null });
      } else {
        setState({
          data: null,
          isLoading: false,
          error: result.error.message,
        });
      }
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      });
    }
  }, []); // No dependencies, uses ref instead

  const reset = useCallback(() => {
    setState({ data: null, isLoading: false, error: null });
  }, []);

  useEffect(() => {
    if (immediate) {
      execute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [immediate]); // Only run when immediate changes, not execute

  return { ...state, execute, reset };
}
