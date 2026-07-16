import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiShare2, FiMinus, FiPlus } from 'react-icons/fi';
import Rating from '../common/Rating';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const discountedPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add to cart');
      return;
    }
    const result = await addToCart(product.id, quantity);
    if (result.success) {
      toast.success(`Added ${quantity} item(s) to cart`);
    } else {
      toast.error(result.error || 'Failed to add to cart');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist');
      return;
    }
    await addToWishlist(product.id);
  };

  const isInWishlistState = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold">{product.name}</h1>
      
      <div className="flex items-center gap-4">
        <Rating rating={product.ratingAvg} count={product.ratingCount} />
        <span className="text-gray-400">|</span>
        <span className="text-gray-500">{product.category?.name}</span>
        {product.brand && (
          <>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500">{product.brand.name}</span>
          </>
        )}
      </div>

      <div className="border-t pt-4">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-primary-600">
            ${discountedPrice.toFixed(2)}
          </span>
          {product.discount > 0 && (
            <>
              <span className="text-lg text-gray-400 line-through">
                ${product.price}
              </span>
              <span className="text-sm text-red-500 font-semibold">
                -{product.discount}%
              </span>
            </>
          )}
        </div>
        <p className="text-sm text-gray-500 mt-1">Tax included. Shipping calculated at checkout.</p>
      </div>

      <div className="space-y-2">
        <p className="text-gray-700 leading-relaxed">{product.description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center border rounded-lg">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-3 hover:bg-gray-100 transition-colors"
          >
            <FiMinus />
          </button>
          <span className="w-16 text-center font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            disabled={quantity >= product.stock}
            className="p-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiPlus />
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="flex-1 btn-primary py-3 text-lg flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <FiShoppingCart /> {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

        <button
          onClick={handleWishlist}
          className={`p-3 border rounded-lg transition-colors ${
            isInWishlistState ? 'bg-red-50 border-red-200 text-red-500' : 'hover:bg-gray-100'
          }`}
        >
          <FiHeart className={isInWishlistState ? 'fill-red-500' : ''} />
        </button>

        <button className="p-3 border rounded-lg hover:bg-gray-100 transition-colors">
          <FiShare2 />
        </button>
      </div>

      <div className="border-t pt-4 space-y-2">
        <p className="text-sm">
          <span className="font-semibold">Availability:</span>
          {product.stock > 0 ? (
            <span className="text-green-600 ml-2">In Stock ({product.stock} units)</span>
          ) : (
            <span className="text-red-600 ml-2">Out of Stock</span>
          )}
        </p>
        <p className="text-sm">
          <span className="font-semibold">SKU:</span>
          <span className="ml-2 text-gray-500">{product.sku || 'N/A'}</span>
        </p>
        {product.tags && product.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            <span className="font-semibold text-sm">Tags:</span>
            {product.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductInfo;