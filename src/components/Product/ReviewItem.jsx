import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { FiUser, FiThumbsUp, FiFlag, FiStar } from 'react-icons/fi';
import Rating from '../common/Rating';

const ReviewItem = ({ review, onHelpful, onReport, isAuthenticated }) => {
  return (
    <div className="border-b pb-6 last:border-0">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <FiUser className="text-primary-600" />
            </div>
            <span className="font-semibold">{review.user?.name || 'Anonymous'}</span>
            {review.isVerified && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                Verified Purchase
              </span>
            )}
          </div>
          <Rating rating={review.rating} size="sm" />
        </div>
        <span className="text-sm text-gray-400">
          {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
        </span>
      </div>
      
      {review.title && (
        <h4 className="font-medium mt-2">{review.title}</h4>
      )}
      <p className="text-gray-700 mt-1">{review.comment}</p>
      
      {review.images && review.images.length > 0 && (
        <div className="flex gap-2 mt-2">
          {review.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Review ${i + 1}`}
              className="w-16 h-16 object-cover rounded"
            />
          ))}
        </div>
      )}
      
      <div className="flex items-center gap-4 mt-2">
        <button
          onClick={() => onHelpful(review.id)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors"
        >
          <FiThumbsUp className="w-4 h-4" />
          Helpful ({review.helpfulCount || 0})
        </button>
        {isAuthenticated && (
          <button
            onClick={() => onReport(review.id)}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            <FiFlag className="w-4 h-4" />
            Report
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewItem;