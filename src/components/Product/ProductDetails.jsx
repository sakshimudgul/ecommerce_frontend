import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductImages from './ProductImages';
import ProductInfo from './ProductInfo';
import ProductSpecs from './ProductSpecs';
import ProductReviews from './ProductReviews';
import RelatedProducts from './RelatedProducts';

const ProductDetails = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return <div className="text-center py-12">Product not found</div>;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProductImages
          images={product.images || []}
          selectedIndex={selectedImage}
          onSelect={setSelectedImage}
        />
        <ProductInfo product={product} />
      </div>

      <ProductSpecs specifications={product.specifications} />
      
      <ProductReviews productId={product.id} />
      
      <RelatedProducts productId={product.id} />
    </div>
  );
};

export default ProductDetails;