import { useLayoutEffect, useRef } from 'react';

type UseInitialScrollParams = {
  itemsCount: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

export const useInitialScroll = ({
  itemsCount,
  containerRef,
}: UseInitialScrollParams) => {
  const didInitialScrollRef = useRef(false);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element || didInitialScrollRef.current) return;
    if (itemsCount === 0) return;

    element.scrollTop = element.scrollHeight;
    didInitialScrollRef.current = true;
  }, [containerRef, itemsCount]);
};
