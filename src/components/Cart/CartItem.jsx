import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { motion } from 'framer-motion';
import useCartStore from '../../store/cartStore';
import useCart from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCartStore();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      <Link to={`/products/${item.Product.id}`}>
        <img 
          src={item.Product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100'} 
          alt={item.Product.name} 
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>
      
      <div className="flex-1">
        <Link to={`/products/${item.Product.id}`}>
          <h3 className="font-semibold text-lg hover:text-primary-600 transition-colors">
            {item.Product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-2">{item.Product.category}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FiMinus />
            </button>
            <span className="w-12 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
              disabled={item.quantity >= item.Product.stock}
            >
              <FiPlus />
            </button>
          </div>
          <div className="text-right">
            <p className="font-bold text-primary-600">${(item.Product.price * item.quantity).toFixed(2)}</p>
            <p className="text-sm text-gray-500">${item.Product.price} each</p>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => removeFromCart(item.productId)}
        className="text-red-500 hover:text-red-700 transition-colors p-2"
      >
        <FiTrash2 />
      </button>
    </motion.div>
  );
};

export default CartItem;