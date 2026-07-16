import { useState } from 'react';
import useReviewStore from '../store/slices/reviewSlice';

const useReviews = () => {
  const {
    reviews,
    loading,
    total,
    ratingStats,
    fetchReviews,
    addReview,
    updateReview,
    deleteReview,
    markHelpful,
  } = useReviewStore();

  const [page, setPage] = useState(1);
  const [limit] = useState(5);

  const loadReviews = (productId) => {
    fetchReviews(productId, { page, limit });
  };

  const loadMore = (productId) => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchReviews(productId, { page: nextPage, limit });
  };

  return {
    reviews,
    loading,
    total,
    ratingStats,
    page,
    limit,
    fetchReviews: loadReviews,
    loadMore,
    addReview,
    updateReview,
    deleteReview,
    markHelpful,
  };
};

export default useReviews;