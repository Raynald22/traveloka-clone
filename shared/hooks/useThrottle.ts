import { useRef, useEffect, useMemo } from "react";
import { throttle } from "@/shared/utils/throttle";

/**
 * Hook buat throttle function - berguna banget buat optimasi performance.
 * Misalnya pas scroll atau resize, daripada function dijalanin terus-terusan,
 * mending di-throttle biar cuma jalan setiap beberapa milliseconds.
 *
 * Contoh pake:
 * const handleScroll = useThrottle(() => {
 *   setIsScrolled(window.scrollY > 10);
 * }, 100); // cuma jalan max setiap 100ms
 */
export function useThrottle<T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  // Simpen callback di ref supaya gak bikin ulang terus
  const callbackRef = useRef(callback);

  // Update ref kalo callback berubah
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Bikin throttled function - pake useMemo biar gak recreate tiap render
  const throttledFn = useMemo(() => {
    // Wrapper biar bisa pake callback terbaru dari ref
    const fn = (...args: Parameters<T>) => {
      callbackRef.current(...args);
    };

    return throttle(fn as T, delay);
  }, [delay]);

  return throttledFn;
}
