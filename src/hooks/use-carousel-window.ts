"use client";

import { useCallback, useMemo, useState } from "react";

export function useCarouselWindow<T>(items: T[], windowSize: number) {
  const [start, setStart] = useState(0);
  const visibleItems = useMemo(() => {
    // Avoid modulo-by-zero for empty lists and wrap the visible window at the end.
    if (items.length === 0) return [];
    return Array.from(
      { length: Math.min(windowSize, items.length) },
      (_, index) => items[(start + index) % items.length],
    );
  }, [items, start, windowSize]);

  const previous = useCallback(() => {
    setStart((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);
  const next = useCallback(() => {
    setStart((current) => (current + 1) % items.length);
  }, [items.length]);

  return { visibleItems, previous, next };
}
