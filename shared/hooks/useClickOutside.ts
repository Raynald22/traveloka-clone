import { useEffect, useRef, RefObject } from "react";

/**
 * Hook buat nutup dropdown/modal kalo user klik diluar element
 * Pake ini biar ga usah tulis logic yang sama berulang-ulang
 *
 * Fixed: Gunakan useRef untuk store handler agar tidak recreate listener
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  handler: () => void,
  enabled: boolean = true
) {
  // Store handler di ref agar selalu up-to-date tanpa trigger re-render
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!enabled) return;

    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handlerRef.current();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, enabled]); // handler tidak di dependency array lagi
}
