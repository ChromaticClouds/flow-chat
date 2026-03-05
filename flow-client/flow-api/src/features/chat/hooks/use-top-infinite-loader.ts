import { useEffect, useRef } from 'react';

type TopInfiniteLoaderType = {
  enabled: boolean;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  root: Element | null;
};

export const useTopInfiniteLoader = ({
  enabled,
  onLoadMore,
  hasMore,
  isLoading,
  root,
}: TopInfiniteLoaderType) => {
  const topRef = useRef<HTMLDivElement | null>(null);

  const latest = useRef({ onLoadMore, hasMore, isLoading });
  
  useEffect(() => {
    latest.current = { onLoadMore, hasMore, isLoading };
  }, [onLoadMore, hasMore, isLoading]);

  const lockRef = useRef(false);

  useEffect(() => {
    if (!isLoading) lockRef.current = false;
  }, [isLoading]);

  useEffect(() => {
    if (!enabled) return;
    if (!root) return;
    const element = topRef.current;
    if (!element) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        const { hasMore, isLoading, onLoadMore } = latest.current;
        if (!hasMore || isLoading) return;
        if (lockRef.current) return;

        lockRef.current = true;
        onLoadMore();
      },
      { root, rootMargin: '200px', threshold: 0 },
    );

    io.observe(element);
    return () => io.disconnect();
  }, [enabled, root]);

  return { topRef };
};
