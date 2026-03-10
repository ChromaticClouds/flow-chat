import { useLayoutEffect, useRef } from 'react';

type UseAutoScrollOnAppendParams = {
  itemsCount: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
  shouldScrollRef: React.RefObject<boolean>;
  isAppendingRef: React.RefObject<boolean>;
};

export const useAutoScrollOnAppend = ({
  itemsCount,
  containerRef,
  shouldScrollRef,
  isAppendingRef,
}: UseAutoScrollOnAppendParams) => {
  const prevCountRef = useRef(itemsCount);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const prevCount = prevCountRef.current;
    prevCountRef.current = itemsCount;

    if (itemsCount <= prevCount || !isAppendingRef.current) return;
    if (!shouldScrollRef.current) {
      isAppendingRef.current = false;
      return;
    }

    element.scrollTop = element.scrollHeight;

    shouldScrollRef.current = false;
    isAppendingRef.current = false;
  }, [itemsCount, containerRef, shouldScrollRef, isAppendingRef]);
};
