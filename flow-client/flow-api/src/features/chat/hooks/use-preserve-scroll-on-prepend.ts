import { useLayoutEffect, useRef } from "react"

export const usePreserveScrollOnPrepend = (itemsCount: number) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevHeightRef = useRef<number>(0);
  const prevCountRef = useRef<number>(itemsCount);

  const capture = () => {
    const element = containerRef.current;
    if (!element) return;
    prevHeightRef.current = element.scrollHeight;
  }

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const prevCount = prevCountRef.current;
    const nextCount = itemsCount;
    prevCountRef.current = nextCount;

    if (nextCount > prevCount) {
      const prevHeight = prevHeightRef.current;
      const nextHeight = element.scrollHeight;
      const delta = nextHeight - prevHeight;
      element.scrollTop = element.scrollTop + delta;
    }
  }, [itemsCount]);

  return { containerRef, capture };
}