import { useState, useEffect, useCallback, useRef } from 'react';

interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

interface UsePaginatedDataOptions<T> {
  fetchFunction: (page: number, params?: any) => Promise<PaginatedResponse<T>>;
  initialParams?: any;
  pageSize?: number;
}

interface UsePaginatedDataReturn<T> {
  data: T[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  currentPage: number;
  totalCount: number;
  loadMore: () => void;
  refresh: () => void;
  updateParams: (newParams: any) => void;
}

export const usePaginatedData = <T>({
  fetchFunction,
  initialParams = {},
  pageSize = 20,
}: UsePaginatedDataOptions<T>): UsePaginatedDataReturn<T> => {
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [params, setParams] = useState(initialParams);
  const [isInitialized, setIsInitialized] = useState(false);

  // Add a ref to prevent multiple simultaneous load more calls
  const isLoadingMoreRef = useRef(false);
  const isFetchingRef = useRef(false);

  const fetchData = useCallback(async (page: number, isLoadMore = false) => {
    // Prevent duplicate calls
    if (isFetchingRef.current) {
      console.log('Preventing duplicate API call');
      return;
    }

    try {
      isFetchingRef.current = true;
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      const response = await fetchFunction(page, { ...params, page_size: pageSize });
      
      if (isLoadMore) {
        setData(prev => [...prev, ...response.results]);
      } else {
        setData(response.results);
      }
      
      setHasNextPage(!!response.next);
      setHasPreviousPage(!!response.previous);
      setTotalCount(response.count);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
      isFetchingRef.current = false;
    }
  }, [fetchFunction, params, pageSize]);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isLoading && !isLoadingMore && !isLoadingMoreRef.current) {
      isLoadingMoreRef.current = true;
      fetchData(currentPage + 1, true).finally(() => {
        isLoadingMoreRef.current = false;
      });
    }
  }, [hasNextPage, isLoading, isLoadingMore, currentPage, fetchData]);

  const refresh = useCallback(() => {
    setData([]);
    setCurrentPage(1);
    isFetchingRef.current = false;
    fetchData(1, false);
  }, [fetchData]);

  const updateParams = useCallback((newParams: any) => {
    // Only update if parameters actually changed
    setParams((prevParams: any) => {
      const hasChanged = JSON.stringify(prevParams) !== JSON.stringify(newParams);
      if (hasChanged) {
        setData([]);
        setCurrentPage(1);
        isFetchingRef.current = false;
        // Trigger fetch directly without setTimeout to avoid circular dependency
        fetchData(1, false);
      }
      return newParams;
    });
  }, []);

  // Initial load
  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
      fetchData(1, false);
    }
  }, [fetchData, isInitialized]);

  return {
    data,
    isLoading,
    isLoadingMore,
    error,
    hasNextPage,
    hasPreviousPage,
    currentPage,
    totalCount,
    loadMore,
    refresh,
    updateParams,
  };
};

export default usePaginatedData;