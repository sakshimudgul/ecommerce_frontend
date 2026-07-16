import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import useCart from '../../../hooks/useCart';

const CartIcon = () => {
  const { totalItems } = useCart();

  return (
    <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
      <FiShoppingCart className="w-6 h-6" />
      {totalItems > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
        >
          {totalItems}
        </motion.span>
      )}
    </Link>
  );
};

export default CartIcon;