import { useLayoutEffect, useRef } from 'react';

type TopInfiniteLoaderType = {
  enabled: boolean;
  onLoadMore: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

export const useTopInfiniteLoader = ({
  enabled,
  onLoadMore,
  hasNextPage,
  isFetchingNextPage,
  containerRef,
}: TopInfiniteLoaderType) => {
  const observerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const element = observerRef.current;
    const root = containerRef.current;

    const options = { root, rootMargin: '0px', threshold: 0 };

    if (!enabled || !root || !element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && hasNextPage && !isFetchingNextPage)
        onLoadMore();
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, hasNextPage, isFetchingNextPage, onLoadMore, containerRef]);

  return { observerRef };
};
