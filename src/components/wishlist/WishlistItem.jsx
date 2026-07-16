import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import Rating from '../common/Rating';
import useWishlist from '../../hooks/useWishlist';
import useCart from '../../hooks/useCart';
import useToast from '../../hooks/useToast';

const WishlistItem = ({ item }) => {
  const { removeFromWishlist, moveToCart } = useWishlist();
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();

  const product = item.product;

  const discountedPrice = product?.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product?.price || 0;

  if (!product) return null;

  const handleMoveToCart = async () => {
    const result = await moveToCart(product.id);
    if (result.success) {
      showSuccess('Moved to cart');
    } else {
      showError('Failed to move to cart');
    }
  };

  const handleRemove = async () => {
    await removeFromWishlist(product.id);
    showSuccess('Removed from wishlist');
  };

  const handleAddToCart = async () => {
    const result = await addToCart(product.id, 1);
    if (result.success) {
      showSuccess('Added to cart');
      await removeFromWishlist(product.id);
    } else {
      showError('Failed to add to cart');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      <Link to={`/products/${product.id}`}>
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/120'}
          alt={product.name}
          className="w-32 h-32 object-cover rounded-lg"
        />
      </Link>

      <div className="flex-1">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500">{product.category?.name}</p>
        <Rating rating={product.ratingAvg} count={product.ratingCount} size="sm" />
        
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xl font-bold text-primary-600">
            ${discountedPrice.toFixed(2)}
          </span>
          {product.discount > 0 && (
            <span className="text-sm text-gray-400 line-through">
              ${product.price}
            </span>
          )}
          {product.discount > 0 && (
            <span className="text-xs text-red-500 font-semibold">
              -{product.discount}%
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="btn-primary text-sm flex items-center gap-2 disabled:opacity-50"
          >
            <FiShoppingCart /> Add to Cart
          </button>
          <button
            onClick={handleMoveToCart}
            className="btn-secondary text-sm flex items-center gap-2"
          >
            Move to Cart
          </button>
          <button
            onClick={handleRemove}
            className="text-red-500 hover:text-red-700 transition-colors p-2"
          >
            <FiTrash2 className="w-5 h-5" />
          </button>
        </div>
        
        {product.stock === 0 && (
          <span className="inline-block mt-2 text-xs text-red-500 font-medium">
            Out of Stock
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default WishlistItem;