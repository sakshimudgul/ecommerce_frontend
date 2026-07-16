import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CartItem from './CartItem';
import CartEmpty from './CartEmpty';

const CartList = ({ items, loading }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-32"></div>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return <CartEmpty />;
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default CartList;