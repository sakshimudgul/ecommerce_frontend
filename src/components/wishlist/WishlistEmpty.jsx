import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

const WishlistEmpty = () => {
  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FiHeart className="text-4xl text-pink-500" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-700 mb-2">Your wishlist is empty</h3>
      <p className="text-gray-500 mb-6 max-w-sm mx-auto">
        Save your favorite items here. Start exploring our products and add items you love!
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/products" className="btn-primary inline-block">
          Start Shopping
        </Link>
        <Link to="/products" className="btn-secondary inline-block">
          Explore Products
        </Link>
      </div>
    </div>
  );
};

export default WishlistEmpty;