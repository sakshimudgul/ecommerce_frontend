import { useEffect, useRef, useCallback } from 'react';

const useInfiniteScroll = (fetchMore, hasMore, isLoading) => {
  const observerRef = useRef(null);
  const lastElementRef = useCallback(
    (node) => {
      if (isLoading) return;
      if (observerRef.current) observerRef.current.disconnect();
      
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          fetchMore();
        }
      });
      
      if (node) observerRef.current.observe(node);
    },
    [isLoading, hasMore, fetchMore]
  );

  return { lastElementRef };
};

export default useInfiniteScroll;