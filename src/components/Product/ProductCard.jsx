import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import useCartStore from '../../store/cartStore';
import toast from 'react-hot-toast';
import useCart from '../../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    const result = await addToCart(product.id, 1);
    if (result.success) toast.success('Added to cart');
    else toast.error(result.error);
  };

  return (
    <motion.div whileHover={{ y: -5 }} className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.imageUrl || 'https://via.placeholder.com/300'} alt={product.name} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
          <div className="flex items-center mb-2"><FiStar className="text-yellow-400 mr-1" /><span>{product.ratingAvg || 0}</span></div>
          <p className="text-gray-600 mb-2">${product.price}</p>
          <button onClick={handleAddToCart} className="w-full btn-primary flex items-center justify-center gap-2"><FiShoppingCart /> Add to Cart</button>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;