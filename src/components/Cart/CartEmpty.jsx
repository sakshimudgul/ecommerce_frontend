import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';

const CartEmpty = () => {
  return (
    <div className="text-center py-16">
      <FiShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
      <h3 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h3>
      <p className="text-gray-500 mb-6">Looks like you haven't added any items yet</p>
      <Link to="/products" className="btn-primary inline-block">
        Start Shopping
      </Link>
    </div>
  );
};

export default CartEmpty;