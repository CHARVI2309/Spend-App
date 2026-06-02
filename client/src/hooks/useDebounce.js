/**
 * useDebounce — Delays updating a value until after delay has elapsed
 * Useful for search inputs to avoid firing API calls on every keystroke
 */

import { useEffect, useState } from "react";

export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
