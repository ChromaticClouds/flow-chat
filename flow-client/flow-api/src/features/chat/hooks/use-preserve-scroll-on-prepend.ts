import { useLayoutEffect, useRef } from 'react';

type UsePreserveScrollOnPrependParams = {
  itemsCount: number;
  isPrependingRef: React.RefObject<boolean>;
};

/**
 * 채팅에서 과거 메세지를 로딩할 때
 * 스크롤 위치가 튀지 않도록 유지하는 훅
 * @param itemsCount - 메세지 개수
 */
export const usePreserveScrollOnPrepend = ({
  itemsCount,
  isPrependingRef,
}: UsePreserveScrollOnPrependParams) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevHeightRef = useRef<number>(0);
  const prevCountRef = useRef<number>(itemsCount);

  /**
   * 메세지 로딩 직전에 호출
   * 현재 scrollHeight를 저장
   */
  const capture = () => {
    const element = containerRef.current;
    if (!element) return;

    prevHeightRef.current = element.scrollHeight;
  };

  /**
   * itemsCount가 변할 때 실행
   * prepend 발생 여부를 판단 후 스크롤 보정
   */
  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const prevCount = prevCountRef.current;

    prevCountRef.current = itemsCount;
    if (itemsCount <= prevCount || !isPrependingRef.current) return;

    const delta = element.scrollHeight - prevHeightRef.current;
    element.scrollTop = delta;

    isPrependingRef.current = false;
  }, [isPrependingRef, itemsCount]);

  return { containerRef, capture };
};
