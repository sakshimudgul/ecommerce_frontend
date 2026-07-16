import React, { useState, useEffect } from 'react';
import { FiStar, FiUser, FiThumbsUp, FiFlag } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';
import Rating from '../common/Rating';
import ReviewForm from './ReviewForm';
import ReviewItem from './ReviewItem';
import useReviews from '../../hooks/useReviews';
import useAuth from '../../hooks/useAuth';

const ProductReviews = ({ productId }) => {
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1);
  const { reviews, loading, total, ratingStats, fetchReviews, markHelpful } = useReviews();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchReviews(productId, { page, limit: 5 });
  }, [productId, page]);

  const handleReviewAdded = () => {
    setShowForm(false);
    fetchReviews(productId, { page: 1, limit: 5 });
  };

  const handleMarkHelpful = async (reviewId) => {
    await markHelpful(reviewId);
    fetchReviews(productId, { page, limit: 5 });
  };

  const handleReport = (reviewId) => {
    // Implement report functionality
    alert('Review reported');
  };

  return (
    <div className="border-t pt-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Customer Reviews</h3>
        {isAuthenticated && !showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            Write a Review
          </button>
        )}
      </div>

      {ratingStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600">
              {ratingStats.average?.toFixed(1) || 0}
            </div>
            <Rating rating={ratingStats.average || 0} size="lg" />
            <div className="text-gray-500 text-sm mt-1">
              {ratingStats.total || 0} reviews
            </div>
          </div>
          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingStats.distribution?.[star] || 0;
              const percentage = ratingStats.total > 0
                ? (count / ratingStats.total) * 100
                : 0;
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-sm w-12">{star} stars</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showForm && (
        <ReviewForm
          productId={productId}
          onSuccess={handleReviewAdded}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-8">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No reviews yet. Be the first to review!
          </div>
        ) : (
          reviews.map((review) => (
            <ReviewItem
              key={review.id}
              review={review}
              onHelpful={handleMarkHelpful}
              onReport={handleReport}
              isAuthenticated={isAuthenticated}
            />
          ))
        )}
      </div>

      {total > 5 && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setPage(p => p + 1)}
            disabled={page * 5 >= total}
            className="text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;