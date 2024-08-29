import { useRef, useCallback } from "react";

/**
 * Custom hook for debouncing a function.
 *
 * @template T - The type of the debounced function.
 * @param {T} callback - The function to debounce.
 * @param {number} delay - The debounce delay in milliseconds.
 * @returns {T} - A debounced version of the provided function.
 */
function useDebounce<T extends (...args: any[]) => void>(
  callback: T,
  delay: number,
): T {
  const timerRef = useRef<number | undefined>(undefined);

  const debouncedFunction = useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = window.setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay],
  );

  return debouncedFunction as T;
}

export default useDebounce;
