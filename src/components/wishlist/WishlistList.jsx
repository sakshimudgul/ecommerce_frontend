import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WishlistItem from './WishlistItem';
import WishlistEmpty from './WishlistEmpty';

const WishlistList = ({ items, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-40"></div>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return <WishlistEmpty />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{items.length} items in your wishlist</p>
      </div>
      <AnimatePresence>
        {items.map((item) => (
          <WishlistItem key={item.productId} item={item} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default WishlistList;