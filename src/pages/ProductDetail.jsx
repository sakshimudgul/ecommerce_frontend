import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import ProductReviews from '../components/Product/ProductReviews';
import productService from '../services/productService';
import useCartStore from '../store/cartStore';
import toast from 'react-hot-toast';
import useProducts from '../hooks/useProducts';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartStore();

  useEffect(() => {
    productService.getProductById(id).then(res => setProduct(res.product));
  }, [id]);

  const handleAddToCart = async () => {
    const result = await addToCart(product.id, quantity);
    if (result.success) toast.success('Added to cart');
    else toast.error(result.error);
  };

  if (!product) return <div className="container mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={product.imageUrl || 'https://via.placeholder.com/500'} alt={product.name} className="w-full rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center mb-4"><FiStar className="text-yellow-400 mr-1" /><span>{product.ratingAvg || 0} ({product.ratingCount} reviews)</span></div>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-3xl font-bold text-blue-600 mb-4">${product.price}</p>
          <p className="mb-4">Stock: {product.stock} units</p>
          <div className="flex gap-4">
            <input type="number" min="1" max={product.stock} value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} className="input-field w-24" />
            <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2"><FiShoppingCart /> Add to Cart</button>
          </div>
        </div>
      </div>
      <ProductReviews productId={product.id} reviews={product.Reviews} onReviewAdded={() => productService.getProductById(id).then(res => setProduct(res.product))} />
    </div>
  );
};

export default ProductDetail;