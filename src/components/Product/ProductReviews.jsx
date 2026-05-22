import React, { useState } from 'react';
import { FiStar } from 'react-icons/fi';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const ProductReviews = ({ productId, reviews, onReviewAdded }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const { isAuthenticated } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Please login to review');
    try {
      await api.post('/reviews', { productId, rating, comment });
      toast.success('Review added');
      setComment('');
      onReviewAdded();
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
      
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-4 mb-4">
          <span>Rating:</span>
          {[1,2,3,4,5].map(star => (
            <button key={star} type="button" onClick={() => setRating(star)} className="text-2xl">
              <FiStar className={star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
            </button>
          ))}
        </div>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write your review..." className="input-field mb-4" rows="3"></textarea>
        <button type="submit" className="btn-primary">Submit Review</button>
      </form>

      <div className="space-y-4">
        {reviews?.map(review => (
          <div key={review.id} className="border-b pb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold">{review.User?.name}</span>
              <div className="flex">{[...Array(review.rating)].map((_, i) => <FiStar key={i} className="text-yellow-400 fill-yellow-400" />)}</div>
            </div>
            <p className="text-gray-600">{review.comment}</p>
            <p className="text-sm text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductReviews;