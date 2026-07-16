import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import useCart from '../../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const discountedPrice = item.product?.discount > 0
    ? item.product.price * (1 - item.product.discount / 100)
    : item.product?.price || 0;

  if (!item.product) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      <Link to={`/products/${item.productId}`}>
        <img
          src={item.product.images?.[0] || 'https://via.placeholder.com/100'}
          alt={item.product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>

      <div className="flex-1">
        <Link to={`/products/${item.productId}`}>
          <h3 className="font-semibold hover:text-primary-600 transition-colors">
            {item.product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500">{item.product.category?.name}</p>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiMinus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
              disabled={item.quantity >= item.product.stock}
            >
              <FiPlus className="w-4 h-4" />
            </button>
          </div>
          <div className="text-right">
            <p className="font-bold text-primary-600">
              ${(discountedPrice * item.quantity).toFixed(2)}
            </p>
            <p className="text-sm text-gray-500">${discountedPrice.toFixed(2)} each</p>
          </div>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.productId)}
        className="text-red-500 hover:text-red-700 transition-colors p-2"
      >
        <FiTrash2 className="w-5 h-5" />
      </button>
    </motion.div>
  );
};

export default CartItem;