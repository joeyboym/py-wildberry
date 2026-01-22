import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollOptions {
  hasNextPage: boolean;
  isLoading: boolean;
  threshold?: number;
  loadMore: () => void;
}

interface UseInfiniteScrollReturn {
  loadMore: () => void;
  isNearBottom: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}

export const useInfiniteScroll = ({
  hasNextPage,
  isLoading,
  threshold = 200,
  loadMore,
}: UseInfiniteScrollOptions): UseInfiniteScrollReturn => {
  const [isNearBottom, setIsNearBottom] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<() => void>(() => {});
  const isTriggeringRef = useRef(false);

  // Store the loadMore function in a ref to avoid dependency issues
  useEffect(() => {
    loadMoreRef.current = loadMore;
  }, [loadMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        const nearBottom = entry.isIntersecting;
        
        // Only update state if it actually changed to prevent unnecessary re-renders
        setIsNearBottom(prev => prev !== nearBottom ? nearBottom : prev);
        
        // Only trigger load more if we're near bottom, have next page, not loading, and haven't already triggered
        if (nearBottom && hasNextPage && !isLoading && !isTriggeringRef.current) {
          isTriggeringRef.current = true;
          // Use a small delay to prevent rapid firing and check again before triggering
          setTimeout(() => {
            if (loadMoreRef.current && hasNextPage && !isLoading) {
              loadMoreRef.current();
            }
            isTriggeringRef.current = false;
          }, 300);
        }
      },
      {
        root: null,
        rootMargin: `${threshold}px`,
        threshold: 0.1,
      }
    );

    observerRef.current.observe(sentinel);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasNextPage, isLoading, threshold]);

  return {
    loadMore: () => {
      if (hasNextPage && !isLoading && loadMoreRef.current && !isTriggeringRef.current) {
        isTriggeringRef.current = true;
        loadMoreRef.current();
        setTimeout(() => {
          isTriggeringRef.current = false;
        }, 1000);
      }
    },
    isNearBottom,
    sentinelRef,
  };
};

export default useInfiniteScroll;